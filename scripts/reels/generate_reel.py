#!/usr/bin/env python3
"""Darkrock Studio — Automated 9:16 English Reels/Shorts Generator (Tarz 1 & Tarz 2)."""

import argparse
import datetime
import glob
import json
import math
import os
import random
import shutil
import struct
import subprocess
import sys
import time
import wave

import imageio_ffmpeg
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))
TMP_DIR = os.path.join(SCRIPT_DIR, "tmp")
STATE_FILE = os.path.join(SCRIPT_DIR, "state.json")

FONT_BLACK = "/System/Library/Fonts/Supplemental/Arial Black.ttf"
FONT_BOLD = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"

# Phone frame placement inside 1080x1920 Reels canvas
PHONE_W, PHONE_H = 832, 1280
PHONE_X = (1080 - PHONE_W) // 2
PHONE_Y = 340
REC_W, REC_H = 560, 864  # >500px avoids headless Chrome min-width letterbox; scales cleanly to 832x1280

GAMES = [
    {
        "id": "2048",
        "path": "/en/tools/2048.html",
        "badge": "99% FAIL THIS PUZZLE",
        "hook1": "Can You Reach 2048?",
        "hook2": "WAIT FOR THE COMBO...",
        "hook3": "SO SMOOTH! TRY NOW",
        "duration": 10.2,
    },
    {
        "id": "block-blast",
        "path": "/en/tools/block-blast.html",
        "badge": "ADDICTIVE 8x8 PUZZLE",
        "hook1": "Satisfying Block Clears!",
        "hook2": "CLEAR FULL LINES...",
        "hook3": "BEAT YOUR HIGH SCORE!",
        "duration": 10.2,
    },
    {
        "id": "minesweeper",
        "path": "/en/tools/minesweeper.html",
        "badge": "CLASSIC BRAIN TEST",
        "hook1": "Minesweeper Reimagined!",
        "hook2": "DON'T HIT A MINE...",
        "hook3": "PURE LOGIC • ZERO LUCK",
        "duration": 10.2,
    },
    {
        "id": "jewel-match",
        "path": "/en/tools/jewel-match.html",
        "badge": "MATCH-3 GEM PUZZLE",
        "hook1": "Match 3D Gemstones!",
        "hook2": "CHAIN BIG COMBOS...",
        "hook3": "PLAY IN YOUR BROWSER!",
        "duration": 10.2,
    },
    {
        "id": "falling-blocks",
        "path": "/en/tools/falling-blocks.html",
        "badge": "RETRO ARCADE",
        "hook1": "Classic Falling Blocks",
        "hook2": "STACK & CLEAR FAST!",
        "hook3": "NO DOWNLOAD NEEDED",
        "duration": 10.2,
    },
    {
        "id": "sudoku",
        "path": "/en/tools/sudoku.html",
        "badge": "DAILY LOGIC",
        "hook1": "Train Your Brain Daily",
        "hook2": "EASY TO MASTER...",
        "hook3": "PLAY FREE ANYTIME!",
        "duration": 10.2,
    },
    {
        "id": "bubble-shooter",
        "path": "/en/tools/bubble-shooter.html",
        "badge": "ARCADE SHOOTER",
        "hook1": "Aim, Shoot & Pop!",
        "hook2": "BIG DROP COMING...",
        "hook3": "100% FREE IN BROWSER",
        "duration": 10.2,
    },
    {
        "id": "snake-game",
        "path": "/en/tools/snake-game.html",
        "badge": "CLASSIC ARCADE",
        "hook1": "How Long Can You Survive?",
        "hook2": "DON'T CRASH NOW!",
        "hook3": "INSTANT BROWSER PLAY",
        "duration": 10.2,
    },
    {
        "id": "brick-breaker",
        "path": "/en/tools/brick-breaker.html",
        "badge": "100-BALL CRUSHER",
        "hook1": "Smash Every Brick!",
        "hook2": "CATCH POWER-UPS...",
        "hook3": "PLAY FREE RIGHT NOW!",
        "duration": 10.2,
    },
    {
        "id": "tilt-maze",
        "path": "/en/tools/tilt-maze.html",
        "badge": "SLIDE PUZZLE",
        "hook1": "Tilt. Slide. Drop!",
        "hook2": "PLAN EVERY MOVE...",
        "hook3": "ENDLESS FREE LEVELS!",
        "duration": 10.2,
    },
    {
        "id": "stack-tower",
        "path": "/en/tools/stack-tower.html",
        "badge": "TIMING CHALLENGE",
        "hook1": "Perfect Timing Only!",
        "hook2": "HIGHER & HIGHER...",
        "hook3": "TEST YOUR REFLEXES!",
        "duration": 10.2,
    },
]

SHOWCASE_CARDS = [
    ("2048", "assets/images/tools/2048.webp"),
    ("Block Blast", "assets/images/tools/blok_bulmaca.webp"),
    ("Minesweeper", "assets/images/tools/mayin_tarlasi.webp"),
    ("Backgammon", "assets/images/tavla_icon.webp"),
]


def detect_default_out_dir():
    """Prefer Google Drive (Drive'ım or My Drive)/Darkrock_Reels if mounted; else Desktop."""
    for sub in ("Drive'ım", "My Drive"):
        cloud_matches = sorted(glob.glob(os.path.expanduser(f"~/Library/CloudStorage/GoogleDrive-*/{sub}")))
        if cloud_matches:
            return os.path.join(cloud_matches[0], "Darkrock_Reels")
    return os.path.expanduser("~/Desktop/Darkrock_Reels")


def load_state():
    if os.path.exists(STATE_FILE):
        try:
            with open(STATE_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return {"last_index": -1, "mood_index": -1}


def save_state(st):
    try:
        with open(STATE_FILE, "w", encoding="utf-8") as f:
            json.dump(st, f, indent=2)
    except Exception:
        pass


def get_game_by_id(gid):
    for g in GAMES:
        if g["id"] == gid:
            return g
    raise ValueError(f"Unknown game id: {gid}")


def pick_next_game(requested_id):
    if requested_id and requested_id != "auto":
        return get_game_by_id(requested_id)
    st = load_state()
    next_idx = (int(st.get("last_index", -1)) + 1) % len(GAMES)
    st["last_index"] = next_idx
    st["updated"] = datetime.datetime.now().isoformat()
    save_state(st)
    return GAMES[next_idx]


def pick_next_mood():
    st = load_state()
    m = (int(st.get("mood_index", -1)) + 1) % 4
    st["mood_index"] = m
    save_state(st)
    return m


def load_font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()


def build_studio_bg_png(out_png):
    """1080x1920 rich dark studio backdrop + sleek phone bezel frame."""
    W, H = 1080, 1920
    img = Image.new("RGBA", (W, H), (11, 15, 29, 255))
    draw = ImageDraw.Draw(img)

    # Rich vertical studio gradient with warm/indigo ambient depth
    for y in range(H):
        t = y / float(H)
        r = int(15 + 18 * math.sin(t * math.pi))
        g = int(20 + 16 * math.sin(t * math.pi))
        b = int(44 + 28 * math.sin(t * math.pi))
        draw.line([(0, y), (W, y)], fill=(r, g, b, 255))

    # Subtle ambient glow behind phone
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse([PHONE_X - 70, PHONE_Y - 70, PHONE_X + PHONE_W + 70, PHONE_Y + PHONE_H + 70], fill=(79, 70, 229, 42))
    img = Image.alpha_composite(img, glow)
    draw = ImageDraw.Draw(img)

    # Phone drop shadow + sleek dark bezel
    pad = 18
    draw.rounded_rectangle(
        [PHONE_X - pad - 4, PHONE_Y - pad + 14, PHONE_X + PHONE_W + pad + 4, PHONE_Y + PHONE_H + pad + 24],
        radius=58, fill=(0, 0, 0, 135)
    )
    draw.rounded_rectangle(
        [PHONE_X - pad, PHONE_Y - pad, PHONE_X + PHONE_W + pad, PHONE_Y + PHONE_H + pad],
        radius=52, fill=(24, 30, 46, 255), outline=(148, 163, 184, 150), width=3
    )

    # Bottom persistent site tag
    f_foot = load_font(FONT_BOLD, 28)
    f_cta = load_font(FONT_BLACK, 32)
    draw.rounded_rectangle([180, 1708, 900, 1784], radius=38, fill=(255, 255, 255, 248))
    draw.text((540, 1746), "PLAY FREE  •  DARKROCKSTUDIO.NET", font=f_cta, fill=(15, 23, 42, 255), anchor="mm")
    draw.text((540, 1834), "NO DOWNLOAD  •  INSTANT BROWSER GAMES", font=f_foot, fill=(250, 204, 21, 240), anchor="mm")

    img.save(out_png, "PNG")


def build_hook_png(badge_txt, headline_txt, accent_rgb, out_png):
    """Transparent 1080x330 top hook banner for timed phase swaps."""
    W, H = 1080, 330
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    f_badge = load_font(FONT_BOLD, 28)
    f_hook = load_font(FONT_BLACK, 64)

    bb = draw.textbbox((0, 0), badge_txt, font=f_badge)
    bw = (bb[2] - bb[0]) + 56
    bh = (bb[3] - bb[1]) + 24
    bx0 = (W - bw) // 2
    by0 = 76
    draw.rounded_rectangle([bx0, by0, bx0 + bw, by0 + bh], radius=bh // 2, fill=accent_rgb + (250,))
    draw.text((W // 2, by0 + bh // 2), badge_txt, font=f_badge, fill=(15, 23, 42, 255), anchor="mm")

    # Auto-fit headline width
    f_size = 64
    while f_size > 40:
        f_hook = load_font(FONT_BLACK, f_size)
        hb = draw.textbbox((0, 0), headline_txt, font=f_hook)
        if (hb[2] - hb[0]) <= 980:
            break
        f_size -= 4

    draw.text((W // 2, 218 + 4), headline_txt, font=f_hook, fill=(0, 0, 0, 180), anchor="mm")
    draw.text((W // 2, 218), headline_txt, font=f_hook, fill=(255, 255, 255, 255), anchor="mm")
    img.save(out_png, "PNG")


def build_endcard_png(out_png):
    """1080x1920 Darkrock Studio Brand End-Card showcasing multiple site games."""
    W, H = 1080, 1920
    img = Image.new("RGBA", (W, H), (12, 16, 32, 255))
    draw = ImageDraw.Draw(img)

    # Radial accent halo
    halo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    hd = ImageDraw.Draw(halo)
    hd.ellipse([140, 260, 940, 1060], fill=(234, 179, 8, 28))
    img = Image.alpha_composite(img, halo)
    draw = ImageDraw.Draw(img)

    # Darkrock Logo
    logo_path = os.path.join(REPO_ROOT, "assets/images/dr_logo.webp")
    if os.path.exists(logo_path):
        logo = Image.open(logo_path).convert("RGBA").resize((190, 190), Image.Resampling.LANCZOS)
        mask = Image.new("L", (190, 190), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, 190, 190], radius=42, fill=255)
        img.paste(logo, (W // 2 - 95, 220), mask)
        draw.rounded_rectangle([W // 2 - 95, 220, W // 2 + 95, 410], radius=42, outline=(250, 204, 21, 220), width=4)

    f_brand = load_font(FONT_BLACK, 64)
    f_sub = load_font(FONT_BOLD, 34)
    f_card = load_font(FONT_BOLD, 28)
    f_cta = load_font(FONT_BLACK, 42)
    f_url = load_font(FONT_BLACK, 38)

    draw.text((W // 2, 485), "DARKROCK STUDIO", font=f_brand, fill=(255, 255, 255, 255), anchor="mm")
    draw.text((W // 2, 552), "15+ FREE BROWSER GAMES • NO DOWNLOAD", font=f_sub, fill=(250, 204, 21, 245), anchor="mm")

    # 2x2 Game Showcase Cards
    card_w, card_h = 370, 270
    gap = 36
    start_x = (W - (card_w * 2 + gap)) // 2
    start_y = 650

    for idx, (title, rel_img) in enumerate(SHOWCASE_CARDS):
        col = idx % 2
        row = idx // 2
        cx0 = start_x + col * (card_w + gap)
        cy0 = start_y + row * (card_h + gap)
        draw.rounded_rectangle([cx0, cy0, cx0 + card_w, cy0 + card_h], radius=26, fill=(28, 36, 58, 255), outline=(100, 116, 139, 140), width=2)
        p_img = os.path.join(REPO_ROOT, rel_img)
        if os.path.exists(p_img):
            thumb = Image.open(p_img).convert("RGBA")
            thumb.thumbnail((330, 175), Image.Resampling.LANCZOS)
            tx = cx0 + (card_w - thumb.width) // 2
            ty = cy0 + 18 + (175 - thumb.height) // 2
            tmask = Image.new("L", thumb.size, 0)
            ImageDraw.Draw(tmask).rounded_rectangle([0, 0, thumb.width, thumb.height], radius=16, fill=255)
            img.paste(thumb, (tx, ty), tmask)
        draw.text((cx0 + card_w // 2, cy0 + card_h - 36), title, font=f_card, fill=(241, 245, 249, 255), anchor="mm")

    # Big CTA Button
    draw.rounded_rectangle([140, 1365, 940, 1485], radius=60, fill=(250, 204, 21, 255))
    draw.text((W // 2, 1425), "PLAY FREE NOW", font=f_cta, fill=(15, 23, 42, 255), anchor="mm")
    draw.text((W // 2, 1555), "darkrockstudio.net", font=f_url, fill=(255, 255, 255, 245), anchor="mm")

    img.save(out_png, "PNG")


def synthesize_arcade_audio(out_wav, duration_sec, mood_idx=0, sfx_times=None):
    """Synthesize upbeat varied arcade groove + whoosh + tap pops + endcard chime."""
    sr = 44100
    total = int(sr * duration_sec)

    moods = [
        {"bpm": 124.0, "bass": [130.81, 130.81, 155.56, 174.61, 196.00, 174.61, 155.56, 146.83], "arp": [523.25, 622.25, 783.99, 1046.50, 783.99, 622.25, 587.33, 783.99]},
        {"bpm": 128.0, "bass": [146.83, 146.83, 174.61, 196.00, 220.00, 196.00, 174.61, 164.81], "arp": [587.33, 698.46, 880.00, 1174.66, 880.00, 698.46, 659.25, 880.00]},
        {"bpm": 118.0, "bass": [110.00, 110.00, 130.81, 146.83, 164.81, 146.83, 130.81, 123.47], "arp": [440.00, 523.25, 659.25, 880.00, 659.25, 523.25, 493.88, 659.25]},
        {"bpm": 132.0, "bass": [164.81, 164.81, 196.00, 220.00, 246.94, 220.00, 196.00, 174.61], "arp": [659.25, 783.99, 987.77, 1318.51, 987.77, 783.99, 739.99, 987.77]},
    ]
    mood = moods[mood_idx % len(moods)]
    step_sec = (60.0 / mood["bpm"]) / 4.0

    rng = random.Random(100 + mood_idx)
    samples = [0.0] * total

    # 1. Intro whoosh (0.0 .. 0.42s)
    lp = 0.0
    for i in range(min(int(sr * 0.42), total)):
        t = i / sr
        env = math.sin(math.pi * (t / 0.42)) ** 1.3
        lp = lp * 0.85 + rng.uniform(-1.0, 1.0) * 0.15
        samples[i] += lp * env * 0.24

    # 2. Beat & melody grid
    step_idx = 0
    while True:
        t0 = step_idx * step_sec
        if t0 >= duration_sec - 0.3:
            break
        s0 = int(t0 * sr)

        if step_idx % 4 == 0:
            for j in range(int(sr * 0.14)):
                idx = s0 + j
                if idx >= total:
                    break
                tj = j / sr
                freq = 128.0 * math.exp(-tj * 22.0) + 48.0
                samples[idx] += math.sin(2.0 * math.pi * freq * tj) * math.exp(-tj * 16.0) * 0.27

        if step_idx % 4 == 2:
            prev_n = 0.0
            for j in range(int(sr * 0.045)):
                idx = s0 + j
                if idx >= total:
                    break
                tj = j / sr
                wn = rng.uniform(-1.0, 1.0)
                hp = wn - prev_n * 0.7
                prev_n = wn
                samples[idx] += hp * math.exp(-tj * 55.0) * 0.075

        if step_idx % 2 == 0:
            bf = mood["bass"][(step_idx // 8) % len(mood["bass"])]
            for j in range(int(sr * 0.19)):
                idx = s0 + j
                if idx >= total:
                    break
                tj = j / sr
                env = math.exp(-tj * 11.0) * min(1.0, tj / 0.008)
                samples[idx] += (0.72 * math.sin(2 * math.pi * bf * tj) + 0.28 * math.sin(4 * math.pi * bf * tj)) * env * 0.15

        if step_idx % 2 == 0 or (step_idx % 8 in (3, 7)):
            af = mood["arp"][step_idx % len(mood["arp"])]
            for j in range(int(sr * 0.16)):
                idx = s0 + j
                if idx >= total:
                    break
                tj = j / sr
                env = math.exp(-tj * 15.0) * min(1.0, tj / 0.005)
                samples[idx] += math.sin(2.0 * math.pi * af * tj) * env * 0.105

        step_idx += 1

    # 3. Crisp tactile tap/pop SFX at key moments
    for idx_t, t_sfx in enumerate(sfx_times or []):
        s0 = int(t_sfx * sr)
        f_pop = 620.0 + (idx_t % 4) * 90.0
        for j in range(int(sr * 0.06)):
            idx = s0 + j
            if 0 <= idx < total:
                tj = j / sr
                samples[idx] += math.sin(2.0 * math.pi * (f_pop + tj * 900.0) * tj) * math.exp(-tj * 42.0) * 0.14

    # 4. End-card celebratory chime around duration - 2.8s
    chime_t = max(1.0, duration_sec - 2.8)
    for ci, cf in enumerate([523.25, 659.25, 783.99, 1046.50]):
        s0 = int((chime_t + ci * 0.08) * sr)
        for j in range(int(sr * 0.35)):
            idx = s0 + j
            if 0 <= idx < total:
                tj = j / sr
                samples[idx] += math.sin(2.0 * math.pi * cf * tj) * math.exp(-tj * 8.5) * 0.11

    fade_out_n = int(sr * 0.55)
    with wave.open(out_wav, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        frames = bytearray()
        for i, v in enumerate(samples):
            if i > total - fade_out_n:
                v *= max(0.0, (total - i) / float(fade_out_n))
            v = math.tanh(v * 1.15)
            ival = max(-32767, min(32767, int(v * 29000)))
            frames.extend(struct.pack("<h", ival))
        wf.writeframes(bytes(frames))


TOUCH_RIPPLE_JS = """
(function(){
  if (window.__drRippleReady) return;
  window.__drRippleReady = true;
  const st = document.createElement('style');
  st.textContent = `
    .dr-reel-ripple {
      position: fixed;
      width: 54px; height: 54px;
      margin: -27px 0 0 -27px;
      border-radius: 50%;
      border: 3px solid rgba(250, 204, 21, 0.95);
      background: rgba(250, 204, 21, 0.28);
      box-shadow: 0 0 14px rgba(250, 204, 21, 0.65);
      pointer-events: none;
      z-index: 999999;
      animation: drReelRip 0.45s cubic-bezier(0.16, 0.84, 0.3, 1) forwards;
    }
    @keyframes drReelRip {
      0% { transform: scale(0.45); opacity: 1; }
      100% { transform: scale(1.55); opacity: 0; }
    }
  `;
  document.head.appendChild(st);
  window.__drShowRipple = function(x, y) {
    const d = document.createElement('div');
    d.className = 'dr-reel-ripple';
    d.style.left = x + 'px';
    d.style.top = y + 'px';
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 480);
  };
  document.addEventListener('pointerdown', (e) => window.__drShowRipple(e.clientX, e.clientY), true);
})();
"""


def trigger_ripple(page, x, y):
    try:
        page.evaluate(f"window.__drShowRipple && window.__drShowRipple({x}, {y})")
    except Exception:
        pass


def play_2048(page, max_sec):
    dirs = ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"]
    box = page.locator("#g2Canvas").bounding_box()
    t_end = time.time() + max_sec
    i = 0
    while time.time() < t_end:
        d = dirs[i % len(dirs)]
        if box:
            cx = box["x"] + box["width"] * 0.5
            cy = box["y"] + box["height"] * 0.5
            dx = -70 if d == "ArrowLeft" else (70 if d == "ArrowRight" else 0)
            dy = -70 if d == "ArrowUp" else (70 if d == "ArrowDown" else 0)
            page.mouse.move(cx - dx * 0.4, cy - dy * 0.4)
            page.mouse.down()
            page.mouse.move(cx + dx, cy + dy, steps=4)
            page.mouse.up()
        else:
            page.keyboard.press(d)
        i += 1
        time.sleep(0.24)


def play_tilt_maze(page, max_sec):
    """Solve a short level with the game's own optimal solver, using real swipes."""
    day = datetime.date.today().toordinal()
    cands = [6 + (day + k) % 9 for k in range(9)]
    sol = None
    for lv in cands:
        page.evaluate(f"tiltMaze.start({lv})")
        s = page.evaluate("tiltMaze.solution()")
        if s and 4 <= len(s) <= 7:
            sol = s
            break
    if not sol:
        page.evaluate("tiltMaze.start(3)")
        sol = page.evaluate("tiltMaze.solution()") or []
    box = page.locator("#tmCanvas").bounding_box()
    time.sleep(0.9)
    t_end = time.time() + max_sec
    pace = max(0.85, min(1.5, (max_sec - 2.0) / max(1, len(sol))))
    for d in sol:
        if time.time() >= t_end:
            break
        if box:
            cx = box["x"] + box["width"] * 0.5
            cy = box["y"] + box["height"] * 0.5
            dx = {"left": -80, "right": 80}.get(d, 0)
            dy = {"up": -80, "down": 80}.get(d, 0)
            page.mouse.move(cx - dx * 0.5, cy - dy * 0.5)
            page.mouse.down()
            page.mouse.move(cx + dx * 0.5, cy + dy * 0.5, steps=4)
            page.mouse.up()
        else:
            page.evaluate(f"tiltMaze.move('{d}')")
        time.sleep(pace)
    rest = t_end - time.time()
    if rest > 0:
        time.sleep(rest)


def play_block_blast(page, max_sec):
    box = page.locator("#bbCanvas").bounding_box()
    if not box:
        time.sleep(max_sec)
        return
    t_end = time.time() + max_sec
    slot_xs = [0.22, 0.50, 0.78]
    grid_pts = [(c, r) for r in range(1, 7) for c in range(1, 7)]
    idx = 0
    while time.time() < t_end:
        sx = box["x"] + box["width"] * slot_xs[idx % 3]
        sy = box["y"] + box["height"] * 0.88
        page.mouse.click(sx, sy)
        time.sleep(0.16)
        gc, gr = grid_pts[(idx * 5) % len(grid_pts)]
        gx = box["x"] + box["width"] * (0.08 + gc * 0.105)
        gy = box["y"] + box["height"] * (0.06 + gr * 0.088)
        page.mouse.click(gx, gy)
        idx += 1
        time.sleep(0.38)


def play_minesweeper(page, max_sec):
    cells = page.locator("#msBoard .ms-cell")
    cnt = cells.count()
    if cnt == 0:
        time.sleep(max_sec)
        return
    t_end = time.time() + max_sec
    cells.nth(cnt // 2).click()
    time.sleep(0.9)
    for idx in [0, 8, 72, 80, 20, 60, 14, 66, 30, 50]:
        if time.time() >= t_end:
            break
        try:
            if page.locator("#msBanner.show").count() > 0:
                page.locator("#msReset").click(timeout=1500)
                time.sleep(0.4)
            if idx < cnt:
                el = cells.nth(idx)
                cls = el.get_attribute("class") or ""
                if "open" not in cls:
                    if idx == 20:
                        page.locator("#msFlagBtn").click(timeout=1500)
                        time.sleep(0.25)
                        el.click(timeout=1500)
                        time.sleep(0.3)
                        page.locator("#msFlagBtn").click(timeout=1500)
                    else:
                        el.click(timeout=1500)
                    time.sleep(0.8)
        except Exception:
            try:
                page.locator("#msReset").click(timeout=1500)
                time.sleep(0.4)
            except Exception:
                pass


def play_jewel_match(page, max_sec):
    box = page.locator("#jmCanvas").bounding_box()
    if not box:
        time.sleep(max_sec)
        return
    t_end = time.time() + max_sec
    step = 0
    while time.time() < t_end:
        r = 1 + (step * 2) % 6
        c = 1 + (step * 3) % 6
        x1 = box["x"] + box["width"] * ((c + 0.5) / 8.0)
        y1 = box["y"] + box["height"] * ((r + 0.5) / 8.0)
        x2 = box["x"] + box["width"] * ((c + 1.5) / 8.0)
        page.mouse.move(x1, y1)
        page.mouse.down()
        page.mouse.move(x2, y1, steps=5)
        page.mouse.up()
        step += 1
        time.sleep(0.55)


def play_falling_blocks(page, max_sec):
    start_btn = page.locator("#tbStartBtn, .tb-start-btn").first
    if start_btn.count() > 0 and start_btn.is_visible():
        start_btn.click()
        time.sleep(0.35)
    moves = ["ArrowLeft", "ArrowUp", "ArrowRight", "Space", "ArrowRight", "ArrowUp", "Space", "ArrowLeft", "ArrowLeft", "Space"]
    t_end = time.time() + max_sec
    i = 0
    while time.time() < t_end:
        page.keyboard.press(moves[i % len(moves)])
        i += 1
        time.sleep(0.30)


def play_sudoku(page, max_sec):
    cells = page.locator(".sd-cell:not(.given)")
    nums = page.locator(".sd-num-btn")
    if cells.count() == 0 or nums.count() == 0:
        time.sleep(max_sec)
        return
    t_end = time.time() + max_sec
    i = 0
    while time.time() < t_end:
        cells.nth((i * 7) % cells.count()).click()
        time.sleep(0.25)
        nums.nth((i * 3) % nums.count()).click()
        i += 1
        time.sleep(0.55)


def play_bubble_shooter(page, max_sec):
    box = page.locator("#bsCanvas").bounding_box()
    if not box:
        time.sleep(max_sec)
        return
    t_end = time.time() + max_sec
    xs = [0.28, 0.72, 0.45, 0.60, 0.22, 0.78]
    i = 0
    while time.time() < t_end:
        tx = box["x"] + box["width"] * xs[i % len(xs)]
        ty = box["y"] + box["height"] * 0.28
        page.mouse.click(tx, ty)
        i += 1
        time.sleep(0.75)


def play_snake(page, max_sec):
    start_btn = page.locator("#snStartBtn, .sn-start-btn, .btn-gold").first
    if start_btn.count() > 0 and start_btn.is_visible():
        start_btn.click()
        time.sleep(0.3)
    dirs = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"]
    t_end = time.time() + max_sec
    i = 0
    while time.time() < t_end:
        page.keyboard.press(dirs[i % 4])
        i += 1
        time.sleep(0.65)


def play_brick_breaker(page, max_sec):
    start_btn = page.locator("#bkStartBtn, .bk-start-btn, .btn-gold").first
    if start_btn.count() > 0 and start_btn.is_visible():
        start_btn.click()
        time.sleep(0.3)
    box = page.locator("#bkCanvas, canvas").first.bounding_box()
    t_end = time.time() + max_sec
    if box:
        page.mouse.click(box["x"] + box["width"] * 0.5, box["y"] + box["height"] * 0.5)
        i = 0
        while time.time() < t_end:
            x = box["x"] + box["width"] * (0.25 + 0.5 * ((i % 2)))
            page.mouse.move(x, box["y"] + box["height"] * 0.85, steps=10)
            i += 1
            time.sleep(0.45)
    else:
        time.sleep(max_sec)


def play_stack_tower(page, max_sec):
    box = page.locator("#skCanvas, canvas").first.bounding_box()
    t_end = time.time() + max_sec
    while time.time() < t_end:
        if box:
            page.mouse.click(box["x"] + box["width"] * 0.5, box["y"] + box["height"] * 0.5)
        else:
            page.keyboard.press("Space")
        time.sleep(0.75)


PLAYERS = {
    "2048": play_2048,
    "block-blast": play_block_blast,
    "minesweeper": play_minesweeper,
    "jewel-match": play_jewel_match,
    "falling-blocks": play_falling_blocks,
    "sudoku": play_sudoku,
    "bubble-shooter": play_bubble_shooter,
    "snake-game": play_snake,
    "brick-breaker": play_brick_breaker,
    "stack-tower": play_stack_tower,
    "tilt-maze": play_tilt_maze,
}


def record_gameplay(game, url_base, raw_video_dir, play_sec):
    url = url_base.rstrip("/") + game["path"]
    print(f"  -> Recording {game['id']} ({play_sec:.1f}s) from {url} ...")
    with sync_playwright() as p:
        launch_kw = {"headless": True}
        # Bundled headless shell records full-height video; system Chrome leaves a gray band at the bottom.
        has_bundled = bool(glob.glob(os.path.expanduser("~/Library/Caches/ms-playwright/chromium_headless_shell-*/*/chrome-headless-shell")))
        if not has_bundled and os.path.exists(CHROME_PATH):
            launch_kw["executable_path"] = CHROME_PATH
        browser = p.chromium.launch(**launch_kw)
        t_start = time.time()
        context = browser.new_context(
            viewport={"width": REC_W, "height": REC_H},
            device_scale_factor=1,
            record_video_dir=raw_video_dir,
            record_video_size={"width": REC_W, "height": REC_H},
        )
        page = context.new_page()
        page.goto(url, wait_until="networkidle", timeout=30000)

        page.add_style_tag(content=f"""
            .site-header, .breadcrumb, .article-hero, .site-footer, .howto-strip,
            .article-card, .related-section, .g2048-controls, .bb-legend, .jm-legend,
            .bs-legend, .dr-fs-bar, .ms-toolbar + p, .tm-controls, .tm-levelnav, .article-header, .breadcrumbs, .breadcrumb {{
                display: none !important;
            }}
            html, body {{
                margin: 0 !important;
                padding: 0 !important;
                width: {REC_W}px !important;
                height: {REC_H}px !important;
                min-height: {REC_H}px !important;
                background: #141b2d !important;
                overflow: hidden !important;
            }}
            body {{
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 8px 6px !important;
                box-sizing: border-box !important;
            }}
            main, .container {{
                width: 100% !important;
                max-width: 100% !important;
                padding: 0 !important;
                margin: 0 !important;
            }}
            .tool-panel, .tb-shell, .sn-shell, .bk-shell, .sk-shell {{
                margin: 0 auto !important;
                width: 100% !important;
                box-sizing: border-box !important;
            }}
        """)
        page.evaluate(TOUCH_RIPPLE_JS)
        time.sleep(0.45)
        t_ready = time.time()

        player_fn = PLAYERS.get(game["id"], play_2048)
        player_fn(page, play_sec)
        time.sleep(0.4)

        video_path = page.video.path()
        context.close()
        browser.close()
    return video_path, max(0.2, t_ready - t_start)


def compose_tarz1(raw_video, trim_start, game, out_mp4, tmp_tag):
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    bg_png = os.path.join(TMP_DIR, f"bg_{tmp_tag}.png")
    h1_png = os.path.join(TMP_DIR, f"h1_{tmp_tag}.png")
    h2_png = os.path.join(TMP_DIR, f"h2_{tmp_tag}.png")
    h3_png = os.path.join(TMP_DIR, f"h3_{tmp_tag}.png")
    end_png = os.path.join(TMP_DIR, f"end_{tmp_tag}.png")
    wav_path = os.path.join(TMP_DIR, f"aud_{tmp_tag}.wav")

    total_dur = 13.0
    build_studio_bg_png(bg_png)
    build_hook_png(game["badge"], game["hook1"], (250, 204, 21), h1_png)
    build_hook_png("WATCH THIS", game["hook2"], (96, 165, 250), h2_png)
    build_hook_png("FREE IN BROWSER", game["hook3"], (74, 222, 128), h3_png)
    build_endcard_png(end_png)
    synthesize_arcade_audio(wav_path, total_dur, mood_idx=pick_next_mood(), sfx_times=[0.5, 1.8, 3.3, 5.0, 6.8, 8.4])

    # Composite: Studio BG -> Phone screen gameplay (10.2s) -> Timed 3-phase hooks -> 2.8s EndCard
    filter_complex = (
        "[1:v]trim=start={t0}:duration=10.20,setpts=PTS-STARTPTS,"
        "scale={pw}:{ph}:flags=lanczos,unsharp=5:5:0.45,eq=contrast=1.04:saturation=1.06[game];"
        "[0:v][game]overlay={px}:{py}[stage];"
        "[stage][2:v]overlay=0:0:enable='between(t,0,3.1)'[s1];"
        "[s1][3:v]overlay=0:0:enable='between(t,3.1,6.6)'[s2];"
        "[s2][4:v]overlay=0:0:enable='between(t,6.6,10.2)'[s3];"
        "[5:v]fade=t=in:st=10.0:d=0.35:alpha=1[ec];"
        "[s3][ec]overlay=0:0:enable='gte(t,10.0)'[vout]"
    ).format(t0=f"{trim_start:.2f}", pw=PHONE_W, ph=PHONE_H, px=PHONE_X, py=PHONE_Y)

    cmd = [
        ffmpeg, "-y",
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", bg_png,
        "-i", raw_video,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", h1_png,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", h2_png,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", h3_png,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", end_png,
        "-i", wav_path,
        "-filter_complex", filter_complex,
        "-map", "[vout]", "-map", "6:a",
        "-t", f"{total_dur:.2f}",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
        out_mp4,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print("FFMPEG ERROR:", res.stderr[-1200:])
        sys.exit(1)


def compose_tarz2_showcase(clips, out_mp4, tmp_tag):
    """Tarz 2: Fast 3-game showcase montage (3.4s each = 10.2s) + 2.8s Brand End-Card."""
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    bg_png = os.path.join(TMP_DIR, f"bg_{tmp_tag}.png")
    h1_png = os.path.join(TMP_DIR, f"h1_{tmp_tag}.png")
    h2_png = os.path.join(TMP_DIR, f"h2_{tmp_tag}.png")
    h3_png = os.path.join(TMP_DIR, f"h3_{tmp_tag}.png")
    end_png = os.path.join(TMP_DIR, f"end_{tmp_tag}.png")
    wav_path = os.path.join(TMP_DIR, f"aud_{tmp_tag}.wav")

    total_dur = 13.0
    build_studio_bg_png(bg_png)
    build_hook_png("15+ FREE GAMES", "Play Instantly in Browser!", (250, 204, 21), h1_png)
    build_hook_png("ZERO DOWNLOADS", "Puzzles, Arcade & Classics", (96, 165, 250), h2_png)
    build_hook_png("CHALLENGE FRIENDS", "Try All Games Free Today!", (74, 222, 128), h3_png)
    build_endcard_png(end_png)
    synthesize_arcade_audio(wav_path, total_dur, mood_idx=pick_next_mood(), sfx_times=[0.4, 3.4, 6.8, 8.6])

    c0, t0 = clips[0]
    c1, t1 = clips[1]
    c2, t2 = clips[2]

    filter_complex = (
        "[1:v]trim=start={t0}:duration=3.40,setpts=PTS-STARTPTS,scale={pw}:{ph}:flags=lanczos,unsharp=5:5:0.45[v0];"
        "[2:v]trim=start={t1}:duration=3.40,setpts=PTS-STARTPTS,scale={pw}:{ph}:flags=lanczos,unsharp=5:5:0.45[v1];"
        "[3:v]trim=start={t2}:duration=3.40,setpts=PTS-STARTPTS,scale={pw}:{ph}:flags=lanczos,unsharp=5:5:0.45[v2];"
        "[v0][v1][v2]concat=n=3:v=1:a=0,eq=contrast=1.04:saturation=1.06[game];"
        "[0:v][game]overlay={px}:{py}[stage];"
        "[stage][4:v]overlay=0:0:enable='between(t,0,3.4)'[s1];"
        "[s1][5:v]overlay=0:0:enable='between(t,3.4,6.8)'[s2];"
        "[s2][6:v]overlay=0:0:enable='between(t,6.8,10.2)'[s3];"
        "[7:v]fade=t=in:st=10.0:d=0.35:alpha=1[ec];"
        "[s3][ec]overlay=0:0:enable='gte(t,10.0)'[vout]"
    ).format(t0=f"{t0:.2f}", t1=f"{t1:.2f}", t2=f"{t2:.2f}", pw=PHONE_W, ph=PHONE_H, px=PHONE_X, py=PHONE_Y)

    cmd = [
        ffmpeg, "-y",
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", bg_png,
        "-i", c0, "-i", c1, "-i", c2,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", h1_png,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", h2_png,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", h3_png,
        "-loop", "1", "-t", f"{total_dur:.2f}", "-i", end_png,
        "-i", wav_path,
        "-filter_complex", filter_complex,
        "-map", "[vout]", "-map", "8:a",
        "-t", f"{total_dur:.2f}",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
        out_mp4,
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print("FFMPEG ERROR:", res.stderr[-1200:])
        sys.exit(1)


def main():
    parser = argparse.ArgumentParser(description="Darkrock 9:16 English Reels Generator")
    parser.add_argument("--style", default="tarz1", choices=["tarz1", "tarz2"], help="tarz1 (single game + endcard) or tarz2 (3-game showcase montage + endcard)")
    parser.add_argument("--game", default="auto", help="Game id for tarz1 (or 'auto')")
    parser.add_argument("--games", default="2048,block-blast,minesweeper", help="Comma-separated 3 game ids for tarz2")
    parser.add_argument("--url-base", default="https://darkrockstudio.net", help="Base site URL")
    parser.add_argument("--out-dir", default=detect_default_out_dir(), help="Output directory")
    args = parser.parse_args()

    os.makedirs(TMP_DIR, exist_ok=True)
    os.makedirs(args.out_dir, exist_ok=True)

    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    raw_dir = os.path.join(TMP_DIR, f"rec_{stamp}")
    os.makedirs(raw_dir, exist_ok=True)

    try:
        if args.style == "tarz2":
            ids = [x.strip() for x in args.games.split(",") if x.strip()][:3]
            if len(ids) < 3:
                ids = ["2048", "block-blast", "minesweeper"]
            clips = []
            for idx, gid in enumerate(ids):
                sub_dir = os.path.join(raw_dir, f"c{idx}")
                os.makedirs(sub_dir, exist_ok=True)
                clips.append(record_gameplay(get_game_by_id(gid), args.url_base, sub_dir, 4.0))
            out_mp4 = os.path.join(args.out_dir, f"darkrock_showcase_{stamp}.mp4")
            compose_tarz2_showcase(clips, out_mp4, stamp)
        else:
            game = pick_next_game(args.game)
            raw_video, trim_start = record_gameplay(game, args.url_base, raw_dir, 10.6)
            out_mp4 = os.path.join(args.out_dir, f"darkrock_{game['id']}_{stamp}.mp4")
            compose_tarz1(raw_video, trim_start, game, out_mp4, stamp)

        print(f"DONE -> {out_mp4} ({os.path.getsize(out_mp4) // 1024} KB)")
    finally:
        shutil.rmtree(raw_dir, ignore_errors=True)
        for p in glob.glob(os.path.join(TMP_DIR, f"*_{stamp}.*")):
            try:
                os.remove(p)
            except Exception:
                pass


if __name__ == "__main__":
    main()
