"""Weekly "Where Malta eats this week" article.

Usage:  python3 tools/where_malta_eats.py 2026-12-28 [--time 10:30]

1. Restaurants live in data/seed/products.json under "restaurants". Each weekly update adds a few
   entries from data/seed/michelin_queue.json (MICHELIN Guide Malta recommended addresses), each with
   "added": "<date>", "michelin": "selected" | "bib" | "star" | "stars2", a three-language "blurb",
   "url" (the restaurant's own website), "michelin_url" (its guide.michelin.com page) and "photo_src"
   (the og:image of that MICHELIN page; the build saves it to site/rest-img/ for the restaurants page).
2. This script then writes data/articles/where-malta-eats-this-week-<date>.json: the restaurants added on
   <date> first, then the full list, and renders its hero image into site/article-img/<slug>/hero.jpg.
The site's restaurants page marks anything added in the last 7 days as "New this week".
"""
import json
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
SEED = ROOT / "data/seed/products.json"
L = lambda en, mt, it: {"en": en, "mt": mt, "it": it}
DIST = {"stars2": L("Two MICHELIN stars", "Żewġ stilel MICHELIN", "Due stelle MICHELIN"),
        "star": L("One MICHELIN star", "Stilla MICHELIN waħda", "Una stella MICHELIN"),
        "bib": L("Bib Gourmand", "Bib Gourmand", "Bib Gourmand"),
        "selected": L("MICHELIN Guide selection", "Magħżul mill-Gwida MICHELIN", "Selezione Guida MICHELIN")}
ORDER = {"stars2": 0, "star": 1, "bib": 2, "selected": 3}
MONTHS = {"en": ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
          "mt": ["Jannar", "Frar", "Marzu", "April", "Mejju", "Ġunju", "Lulju", "Awwissu", "Settembru", "Ottubru", "Novembru", "Diċembru"],
          "it": ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"]}


def dist_of(r):
    if r.get("michelin"):
        return r["michelin"]
    h = (r.get("highlight") or "").lower()
    return "stars2" if "two michelin" in h else "star" if "michelin star" in h else "bib" if "bib gourmand" in h else None


def font(size, bold=False):
    for f in (["/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"] if bold else ["/usr/share/fonts/opentype/inter/Inter-Medium.otf"]) + \
             ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if Path(f).exists():
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()


def hero(path, d, names):
    W, H = 1600, 1000
    im = Image.new("RGB", (W, H), "#0d2a4a")
    g = ImageDraw.Draw(im)
    for y in range(H):  # soft vertical gradient
        t = y / H
        g.line([(0, y), (W, y)], fill=(int(13 + 20 * (1 - t)), int(42 + 30 * (1 - t)), int(74 + 60 * (1 - t))))
    # plate and cutlery motif on the right
    cx, cy, R = 1210, 470, 250
    g.ellipse([cx - R, cy - R, cx + R, cy + R], fill="#f6efe4")
    g.ellipse([cx - R + 40, cy - R + 40, cx + R - 40, cy + R - 40], outline="#e4d6bf", width=6)
    g.rounded_rectangle([cx - R - 90, cy - 190, cx - R - 66, cy + 230], 12, fill="#f6efe4")
    for k in range(4):
        g.rounded_rectangle([cx - R - 104 + k * 14, cy - 230, cx - R - 96 + k * 14, cy - 120], 4, fill="#f6efe4")
    g.rounded_rectangle([cx + R + 66, cy - 230, cx + R + 96, cy + 230], 14, fill="#f6efe4")
    g.text((cx, cy - 40), str(len(names)), font=font(200, True), fill="#0d2a4a", anchor="mm")
    g.text((cx, cy + 90), "NEW THIS WEEK", font=font(34, True), fill="#c0392b", anchor="mm")
    g.text((90, 110), "WHERE MALTA EATS THIS WEEK", font=font(30, True), fill="#f2b26b")
    e = d + timedelta(days=6)  # the week the list is for: publishing day to the following Sunday
    span = f"{d.day} to {e.day} {MONTHS['en'][d.month - 1]}" if e.month == d.month else f"{d.day} {MONTHS['en'][d.month - 1][:3]} to {e.day} {MONTHS['en'][e.month - 1][:3]}"
    g.text((90, 160), span, font=font(76, True), fill="#ffffff")
    g.text((92, 252), f"Week of {d.day} {MONTHS['en'][d.month - 1]} {d.year}", font=font(30), fill="#b9c7da")
    y = 330
    for n in names:
        g.rounded_rectangle([90, y, 700, y + 92], 22, fill="#163b66")
        g.text((124, y + 46), n, font=font(40, True), fill="#ffffff", anchor="lm")
        y += 112
    g.text((90, H - 90), "Picked from the MICHELIN Guide Malta 2026  ·  comparemalta.ai", font=font(28), fill="#b9c7da")
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "JPEG", quality=88, progressive=True)


def main():
    d = date.fromisoformat(sys.argv[1])
    hhmm = sys.argv[sys.argv.index("--time") + 1] if "--time" in sys.argv else "10:30"
    rest = json.loads(SEED.read_text())["restaurants"]
    new = [r for r in rest if r.get("added") == d.isoformat()]
    if not new:
        sys.exit(f"no restaurants with added = {d} in {SEED}")
    slug = f"where-malta-eats-this-week-{d.isoformat()}"
    img = f"article-img/{slug}"
    hero(ROOT / "site" / img / "cover.jpg", d, [r["provider"] for r in new])
    when = {k: f"{d.day} {MONTHS[k][d.month - 1]}" for k in MONTHS}
    names = ", ".join(r["provider"] for r in new[:-1]) + " and " + new[-1]["provider"] if len(new) > 1 else new[0]["provider"]
    namesmt = names.replace(" and ", " u ")
    namesit = names.replace(" and ", " e ")
    items = []
    for r in new:
        it = {"name": r["provider"], "locality": r.get("area", ""), "cuisine": r.get("cuisine") or "", "badge": DIST[dist_of(r) or "selected"],
              "badge_kind": "best", "text": r.get("blurb") or L(r.get("highlight", ""), r.get("highlight", ""), r.get("highlight", "")),
              "points": r.get("points", []), "url": r.get("url"), "schema_type": "Restaurant", "image_alt": f"{r['provider']}, {r.get('area', '')}"}
        if r.get("photo_src") or r.get("image_site"):  # the restaurant's own photo (its MICHELIN Guide page picture)
            it.update(image_site=r.get("photo_src") or r["image_site"], image_min_w=600, image_credit_url=r.get("michelin_url") or r.get("url"))
        it["image_query"] = r.get("image_query") or f"{r['provider']} {r.get('area', '')} Malta"
        items.append(it)
    allm = sorted([r for r in rest if dist_of(r)], key=lambda r: (ORDER[dist_of(r)], r["provider"]))
    table = {"columns": [{"label": L("Where", "Fejn", "Dove")}, {"label": L("Cuisine", "Kċina", "Cucina")}, {"label": L("MICHELIN Guide 2026", "Gwida MICHELIN 2026", "Guida MICHELIN 2026")}],
             "rows": [{"name": L(r["provider"] + " · new", r["provider"] + " · ġdid", r["provider"] + " · nuovo") if r.get("added") == d.isoformat() else r["provider"], **({"url": r["url"]} if r.get("url") and "google.com/search" not in r["url"] else {}),
                       "cells": [{"p": r.get("area") or ""}, {"p": r.get("cuisine") or ""}, {"p": DIST[dist_of(r)]}]} for r in allm],
             "note": L(f"{len(allm)} restaurants on our list so far, the new ones marked as new. We add a few more from the MICHELIN Guide Malta every Monday.",
                       f"{len(allm)} ristorant fil-lista tagħna s'issa, il-ġodda mmarkati bħala ġodda. Inżidu ftit oħra mill-Gwida MICHELIN Malta kull nhar ta' Tnejn.",
                       f"{len(allm)} ristoranti nella nostra lista finora, i nuovi segnati come nuovi. Ne aggiungiamo alcuni dalla Guida MICHELIN Malta ogni lunedì.")}
    n = len(new)
    art = {"slug": slug, "date": f"{d.isoformat()}T{hhmm}:00+00:00",
           "publish_at": datetime.fromisoformat(f"{d.isoformat()}T{hhmm}:00+00:00").replace(minute=max(0, int(hhmm[3:]) - 10)).isoformat(), "preview": True,
           "topic": L("Food", "Ikel", "Cibo"), "kicker": L("Where Malta eats", "Fejn tiekol Malta", "Dove mangia Malta"),
           "title": L(f"Where Malta eats this week: {n} new MICHELIN picks ({when['en']})",
                      f"Fejn tiekol Malta din il-ġimgħa: {n} għażliet ġodda tal-MICHELIN ({when['mt']})",
                      f"Dove mangia Malta questa settimana: {n} nuove scelte MICHELIN ({when['it']})"),
           "summary": L(f"New on our restaurant list this week: {names}. Plus the full list of MICHELIN starred, Bib Gourmand and recommended restaurants we cover.",
                        f"Ġodda fil-lista tar-ristoranti tagħna din il-ġimgħa: {namesmt}. U l-lista sħiħa tar-ristoranti bi stilel MICHELIN, Bib Gourmand u rakkomandati li nkopru.",
                        f"Nuovi nella nostra lista questa settimana: {namesit}. Più l'elenco completo dei ristoranti stellati MICHELIN, Bib Gourmand e consigliati che seguiamo."),
           "intro": L("Every Monday we add a few restaurants from the MICHELIN Guide Malta to our \"Where Malta eats this week\" list, so it slowly grows into a complete map of the islands' best tables. Here is what is new this week, followed by the full list.",
                      "Kull nhar ta' Tnejn inżidu ftit ristoranti mill-Gwida MICHELIN Malta mal-lista tagħna \"Fejn tiekol Malta din il-ġimgħa\", biex bil-mod issir mappa sħiħa tal-aqwa mwejjed tal-gżejjer. Hawn x'hemm ġdid din il-ġimgħa, u wara l-lista sħiħa.",
                      "Ogni lunedì aggiungiamo alcuni ristoranti della Guida MICHELIN Malta alla nostra lista \"Dove mangia Malta questa settimana\", che così diventa a poco a poco una mappa completa delle migliori tavole delle isole. Ecco le novità della settimana, poi l'elenco completo."),
           "hero_photo": "cover.jpg", "hero_credit": {"own": True, "author": "CompareMalta.ai"},
           "sections": [
               {"heading": L("New this week", "Ġodda din il-ġimgħa", "Novità della settimana"), "items": items},
               {"heading": L("The full list", "Il-lista sħiħa", "L'elenco completo"), "table": table,
                "links": [{"label": L("Browse all restaurants", "Ara r-ristoranti kollha", "Vedi tutti i ristoranti"), "href": "#dining", "url": "https://comparemalta.ai/en/restaurants/"}]}],
           "outro": L("Distinctions are from the MICHELIN Guide Malta 2026. Opening hours and menus change, so check with the restaurant before you go. No restaurant paid to be on this list.",
                      "Id-distinzjonijiet huma mill-Gwida MICHELIN Malta 2026. Il-ħinijiet u l-menus jinbidlu, allura iċċekkja mar-ristorant qabel tmur. L-ebda ristorant ma ħallas biex ikun f'din il-lista.",
                      "Le distinzioni sono della Guida MICHELIN Malta 2026. Orari e menu cambiano, quindi verificate con il ristorante prima di andare. Nessun ristorante ha pagato per essere in questa lista."),
           "sources": [{"name": "Malta Tourism Authority: MICHELIN Guide Malta 2026", "url": "https://mta.com.mt/news/michelin-guide-2026-destination-high-quality-gastronomic-experiences/"}] +
                      [{"name": f"MICHELIN Guide: {r['provider']}", "url": r.get("michelin_url") or r["url"]} for r in new if "guide.michelin.com" in (r.get("michelin_url") or r.get("url") or "")]}
    out = ROOT / "data/articles" / f"{slug}.json"
    out.write_text(json.dumps(art, ensure_ascii=False, indent=1))
    print("wrote", out.relative_to(ROOT), "with", n, "new and", len(allm), "in total")


if __name__ == "__main__":
    main()
