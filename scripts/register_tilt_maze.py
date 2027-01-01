#!/usr/bin/env python3
"""Register Tilt Maze on every language's home page (card + footer link) and in sitemap.xml. Idempotent."""
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_tilt_pages import C, LANGS, ROOT, new_path, esc  # noqa: E402

DESC = {
    "en": "Tilt the board, slide until you hit a wall and drop the ball in the hole. Endless levels with verified par and hints.",
    "tr": "Tahtayı eğ, bir duvara çarpana kadar kay ve topu deliğe düşür. Doğrulanmış par ve ipuçlarıyla sınırsız seviye.",
    "es": "Inclina el tablero, desliza hasta chocar con una pared y mete la bola en el agujero. Niveles infinitos con par verificado y pistas.",
    "de": "Kippe das Brett, rutsche bis zur Wand und versenke die Kugel im Loch. Endlose Levels mit geprüftem Par und Hinweisen.",
    "pt": "Incline o tabuleiro, deslize até bater na parede e coloque a bola no buraco. Níveis infinitos com par verificado e dicas.",
    "ar": "أمِل اللوحة وانزلق حتى الجدار وأسقط الكرة في الحفرة. مستويات لا نهائية بحد أمثل موثّق وتلميحات.",
    "fr": "Inclinez le plateau, glissez jusqu'au mur et faites tomber la bille dans le trou. Niveaux infinis, par vérifié et indices.",
    "ja": "ボードを傾け、壁まで滑らせてボールを穴へ。検証済みパーとヒントつきの無限レベル。",
    "ru": "Наклоняйте поле, скользите до стены и загоняйте шарик в лунку. Бесконечные уровни с проверенным паром и подсказками.",
}


def index_path(lang):
    return "index.html" if lang == "tr" else f"{lang}/index.html"


def old_href(lang):
    return {"tr": "/araclar/kule-dizme.html", "en": "/en/tools/stack-tower.html"}.get(lang, f"/{lang}/stack-tower.html")


def register_index(lang):
    path = os.path.join(ROOT, index_path(lang))
    html = open(path, encoding="utf-8").read()
    new_href = "/" + new_path(lang)
    if new_href in html:
        return "skip"
    c = C[lang]
    old = old_href(lang)

    # Card: clone stack-tower card, insert the Tilt card before it
    m = re.search(r'( *)<article class="portal-card" data-cat="arcade">\s*<a href="%s" class="portal-thumb">.*?</article>\n' % re.escape(old), html, flags=re.S)
    if not m:
        return "no-card"
    card = m.group(0)
    new_card = card.replace(old, new_href).replace('data-cat="arcade"', 'data-cat="puzzle"')
    new_card = re.sub(r'/assets/images/tools/[a-z_0-9]+\.webp', '/assets/images/tools/tilt_maze.webp', new_card)
    new_card = re.sub(r'alt="[^"]*"', 'alt="%s"' % esc(c["name"]), new_card, count=1)
    new_card = re.sub(r'(<h2 class="portal-card-title">)[^<]*(</h2>)', lambda mm: mm.group(1) + esc(c["name"]) + mm.group(2), new_card)
    new_card = re.sub(r'(<p class="portal-card-desc">)[^<]*(</p>)', lambda mm: mm.group(1) + esc(DESC[lang]) + mm.group(2), new_card)
    html = html.replace(card, new_card + "\n" + card, 1)

    # Footer list link
    fm = re.search(r'( *)<li><a href="%s">[^<]*</a></li>\n' % re.escape(old), html)
    if fm:
        li = fm.group(0)
        new_li = '%s<li><a href="%s">%s</a></li>\n' % (fm.group(1), new_href, esc(c["name"]))
        html = html.replace(li, new_li + li, 1)

    open(path, "w", encoding="utf-8").write(html)
    return "ok"


def register_sitemap():
    path = os.path.join(ROOT, "sitemap.xml")
    xml = open(path, encoding="utf-8").read()
    add = ""
    for lang in LANGS:
        loc = "https://darkrockstudio.net/" + new_path(lang)
        if loc in xml:
            continue
        add += "  <url>\n    <loc>%s</loc>\n    <lastmod>2027-01-01</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n" % loc
    if add:
        xml = xml.replace("</urlset>", add + "</urlset>")
        open(path, "w", encoding="utf-8").write(xml)
    return "added" if add else "skip"


if __name__ == "__main__":
    for lg in LANGS:
        print(lg, register_index(lg))
    print("sitemap", register_sitemap())
