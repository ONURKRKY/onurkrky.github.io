#!/usr/bin/env python3
"""Darkrock Studio — Daily 15:00 Automated Reels Runner (2 videos/day -> Google Drive)."""

import argparse
import datetime
import json
import os
import subprocess
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
VENV_PYTHON = os.path.join(SCRIPT_DIR, ".venv", "bin", "python3")
GENERATOR = os.path.join(SCRIPT_DIR, "generate_reel.py")
DAILY_STATE_FILE = os.path.join(SCRIPT_DIR, "daily_state.json")
LOG_FILE = os.path.join(SCRIPT_DIR, "daily.log")

# Keep in sync with GAMES order in generate_reel.py
GAME_IDS = [
    "2048",
    "block-blast",
    "minesweeper",
    "jewel-match",
    "falling-blocks",
    "sudoku",
    "bubble-shooter",
    "snake-game",
    "brick-breaker",
    "tilt-maze",
    "stack-tower",
]


LIVE_CHECK = {"tilt-maze": "https://darkrockstudio.net/en/tools/tilt-maze.html"}


def log(msg):
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line, flush=True)
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def load_daily_state():
    if os.path.exists(DAILY_STATE_FILE):
        try:
            with open(DAILY_STATE_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"last_daily_date": "", "rotation_idx": -1}


def save_daily_state(state):
    with open(DAILY_STATE_FILE, "w", encoding="utf-8") as f:
        json.dump(state, f, indent=2)


def is_live(game_id):
    """Games not yet deployed to production are skipped from rotation."""
    url = LIVE_CHECK.get(game_id)
    if not url:
        return True
    try:
        import urllib.request
        req = urllib.request.Request(url, headers={"User-Agent": "DarkrockReels/1.0"})
        with urllib.request.urlopen(req, timeout=15) as r:
            return r.status == 200
    except Exception:
        return False


def next_game_id(state):
    for _ in range(len(GAME_IDS)):
        state["rotation_idx"] = (state.get("rotation_idx", -1) + 1) % len(GAME_IDS)
        gid = GAME_IDS[state["rotation_idx"]]
        if is_live(gid):
            return gid
        log(f"Skipping {gid}: page not live yet.")
    return GAME_IDS[state["rotation_idx"]]


def run_generator(args_list):
    py = VENV_PYTHON if os.path.exists(VENV_PYTHON) else sys.executable
    cmd = [py, GENERATOR] + args_list
    log("Running: " + " ".join(cmd))
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.stdout:
        for line in res.stdout.strip().splitlines():
            log("  " + line)
    if res.returncode != 0:
        if res.stderr:
            for line in res.stderr.strip().splitlines():
                log("  ERR: " + line)
        raise RuntimeError(f"generate_reel.py failed with code {res.returncode}")


def main():
    parser = argparse.ArgumentParser(description="Daily Darkrock Reels runner (2 videos/day)")
    parser.add_argument("--force", action="store_true", help="Run even if already ran today")
    parser.add_argument("--out-dir", default=None, help="Override output directory")
    args = parser.parse_args()

    today = datetime.date.today().isoformat()
    weekday = datetime.date.today().weekday()  # 0=Mon, 1=Tue, ..., 5=Sat, 6=Sun
    state = load_daily_state()

    if not args.force and state.get("last_daily_date") == today:
        log(f"Already ran today ({today}); skipping.")
        return

    out_args = ["--out-dir", args.out_dir] if args.out_dir else []

    # Video 1: Always Tarz 1 (single-game deep dive)
    g1 = next_game_id(state)
    log(f"=== Daily Video 1/2: Tarz 1 ({g1}) ===")
    run_generator(["--style", "tarz1", "--game", g1] + out_args)

    # Video 2: Tarz 2 Showcase on Tue (1) & Sat (5); Tarz 1 on other days (different game)
    if weekday in (1, 5):
        showcase_games = [next_game_id(state), next_game_id(state), next_game_id(state)]
        # Ensure g1 is not the first clip of showcase if possible
        if showcase_games[0] == g1:
            showcase_games = showcase_games[1:] + [next_game_id(state)]
        games_arg = ",".join(showcase_games)
        log(f"=== Daily Video 2/2: Tarz 2 Showcase ({games_arg}) ===")
        run_generator(["--style", "tarz2", "--games", games_arg] + out_args)
    else:
        g2 = next_game_id(state)
        if g2 == g1:
            g2 = next_game_id(state)
        log(f"=== Daily Video 2/2: Tarz 1 ({g2}) ===")
        run_generator(["--style", "tarz1", "--game", g2] + out_args)

    state["last_daily_date"] = today
    save_daily_state(state)
    log(f"Daily run completed for {today}.")


if __name__ == "__main__":
    main()
