"""CompareMalta.ai articles ("Malta today" features).

Articles are written as JSON in data/articles/<slug>.json (see docs/ARTICLES.md for the format). Each run:

  * resolves every picture from Wikimedia Commons (freely licensed photos only), saves a resized copy under
    site/article-img/<slug>/ and keeps the author and licence so the page can credit them;
  * writes site/data/articles.json (the index the news stream mixes in) and site/data/articles/<slug>.json (full text);
  * returns static, crawlable pages (site/<lang>/articles/<slug>/) for seo.py to write and add to the sitemap.

Articles with a future "date" stay hidden until that day, so several can be queued at once."""
from __future__ import annotations

import hashlib
import html
import json
import io
import re
from datetime import datetime, timezone
from urllib.parse import quote, urljoin, urlparse

from .common import OUT, ROOT, STATE, http_get, load_json, log, now_iso, save_json

SRC = ROOT / "data" / "articles"
IMG = OUT.parent / "article-img"
LANGS = ("en", "mt", "it")
FREE = re.compile(r"^(cc0|public domain|pd|cc by(-sa)? ?[0-9.]*|cc-by(-sa)?-[0-9.]+)", re.I)
COMMONS = "https://commons.wikimedia.org/w/api.php"


def _txt(v, lang):
    if isinstance(v, dict):
        return v.get(lang) or v.get("en") or ""
    return v or ""


def _strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s or ""))).strip()


def _author(raw: str) -> str:
    """Photographer's name only: Commons 'Artist' fields often add a link wrapper or a sentence of description."""
    m = re.search(r"<a[^>]*>(.*?)</a>", raw or "", re.S)
    name = _strip(m.group(1) if m else raw)
    name = re.split(r"\s{2,}|\s(?:This|A|An|The|I)\s|\s\.|[.;(]\s", name)[0].strip(" .,-")
    return name[:60] or "Wikimedia Commons"


def _commons(query: str):
    """First freely licensed bitmap on Wikimedia Commons for a search, with credit."""
    exact = query.startswith("File:")  # a pinned file name is used as is; a search takes the first suitable result
    params = {"action": "query", "format": "json", "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 1200,
              **({"titles": query} if exact else {"generator": "search", "gsrsearch": f"{query} filetype:bitmap", "gsrnamespace": 6, "gsrlimit": 8})}
    data = http_get(COMMONS, params=params, timeout=15).json()
    pages = sorted((data.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        meta = ii.get("extmetadata") or {}
        lic = _strip((meta.get("LicenseShortName") or {}).get("value", ""))
        if not FREE.match(lic) or (not exact and ((ii.get("width") or 0) < 800 or (ii.get("width") or 0) < (ii.get("height") or 0))):
            continue  # free licence, landscape, big enough
        src, w, h = ii.get("thumburl") or ii.get("url"), ii.get("width") or 1, ii.get("height") or 1
        need = min(w, int(620 * w / h) + 1)  # wide panoramas need a wider thumbnail to stay sharp after the 16:10 crop
        if need >= w and not ii.get("url", "").lower().endswith((".tif", ".tiff")):
            src = ii.get("url") or src  # the original is small enough
        elif need > 1200 and re.search(r"/(lossy-page1-)?1200px-", src or ""):
            src = re.sub(r"/(lossy-page1-)?1200px-", lambda m: f"/{m.group(1) or ''}{need}px-", src)
        return {"file": p["title"], "src": src, "page": ii.get("descriptionurl"),
                "author": _author((meta.get("Artist") or {}).get("value", "")), "license": lic}
    return None


def _named(name, url=None):
    """A provider or place name, linked to its own site when the article gives one."""
    return f'<a href="{html.escape(url)}" rel="noopener" target="_blank">{html.escape(name)}</a>' if url else html.escape(name)


def _save(src_url, dest, fit=False, min_w=0, crop=None):
    from PIL import Image

    img = Image.open(io.BytesIO(http_get(src_url, timeout=20).content))
    if crop:  # [x0, y0, x1, y1] as fractions of the picture, to cut one element (a card) out of a larger visual
        W, H = img.size; img = img.crop((round(crop[0] * W), round(crop[1] * H), round(crop[2] * W), round(crop[3] * H)))
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA"); bg = Image.new("RGBA", img.size, (255, 255, 255, 255)); bg.alpha_composite(img); img = bg
    img = img.convert("RGB")
    w, h = img.size
    if w < min_w:
        raise ValueError(f"too small: {w}px")
    target = 16 / 10
    if fit:
        r = w / h
        px = [img.getpixel(p) for p in ((2, 2), (w - 3, 2), (2, h - 3), (w - 3, h - 3))]
        plain = all(min(c) > 235 for c in px)  # logo or card on white
        if plain or not 1.3 <= r <= 2.0:  # show the whole picture on a 16:10 canvas instead of cropping it
            from PIL import ImageFilter
            if plain:
                canvas = Image.new("RGB", (960, 600), (255, 255, 255)); box = (760, 480)
            else:  # a soft, blurred copy of the photo fills the rest
                k = max(960 / w, 600 / h)
                cov = img.resize((max(960, round(w * k)), max(600, round(h * k))))
                cov = cov.crop(((cov.width - 960) // 2, (cov.height - 600) // 2, (cov.width - 960) // 2 + 960, (cov.height - 600) // 2 + 600))
                canvas = cov.filter(ImageFilter.GaussianBlur(30)).point(lambda v: int(v * .85 + 30)); box = (960, 600)
            im = img.copy(); im.thumbnail(box, Image.LANCZOS)
            canvas.paste(im, ((960 - im.width) // 2, (600 - im.height) // 2))
            dest.parent.mkdir(parents=True, exist_ok=True)
            canvas.save(dest, "JPEG", quality=84, optimize=True, progressive=True)
            return
    if w / h > target:
        nw = int(h * target); img = img.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / target); img = img.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.resize((960, 600), Image.LANCZOS).save(dest, "JPEG", quality=80, optimize=True, progressive=True)


def _sponsor_logo(slug, sp):
    """Download a sponsor's own logo once into site/article-img/<slug>/ so pages never hotlink it."""
    url = sp.get("logo_url")
    if not url:
        return
    ext = ".svg" if url.lower().split("?")[0].endswith(".svg") else ".png"
    dest = IMG / slug / f"sponsor-logo{ext}"
    if not dest.exists():
        try:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(http_get(url, timeout=20).content)
        except Exception as e:  # noqa: BLE001
            log.warning("articles: no sponsor logo for %s: %s", slug, e)
            return
    sp["logo"] = f"article-img/{slug}/{dest.name}"


def _picture(slug, key, query, cache):
    """Return {image, credit} for one picture, downloading it once and reusing it afterwards."""
    if not query:
        return {}
    dest = IMG / slug / f"{key}.jpg"
    ck = f"{slug}/{key}"
    hit = cache.get(ck)
    if hit and hit.get("query") == query and hit.get("v") == 2 and dest.exists():
        return {"image": f"article-img/{slug}/{key}.jpg", "credit": hit["credit"]}
    try:
        found = _commons(query)
        if not found:
            return {}
        _save(found["src"], dest)
        credit = {"author": found["author"], "license": found["license"], "url": found["page"], "file": found["file"]}
        cache[ck] = {"query": query, "credit": credit, "v": 2}
        return {"image": f"article-img/{slug}/{key}.jpg", "credit": credit}
    except Exception as e:  # noqa: BLE001  a missing photo never blocks an article
        log.warning("articles: no picture for %s (%s): %s", ck, query, e)
        if hit and dest.exists():
            return {"image": f"article-img/{slug}/{key}.jpg", "credit": hit["credit"]}
        return {}


def _site_picture(slug, key, page, cache, home=None, crop=None, min_w=600):
    """The picture a company publishes for link previews (og:image) on its own page, with the site as credit."""
    dest = IMG / slug / f"{key}.jpg"
    ck = f"{slug}/{key}"
    hit = cache.get(ck)
    home = home or page
    credit = {"site": urlparse(home).netloc.removeprefix("www."), "url": home}
    if hit and hit.get("query") == page and hit.get("v") == 3 and hit.get("crop") == crop and dest.exists():
        return {"image": f"article-img/{slug}/{key}.jpg", "credit": credit}
    try:
        if re.search(r"\.(jpe?g|png|webp)(\?|$)", page, re.I):  # a direct image from the company's own site
            cands = [page]
        else:
            doc = http_get(page, timeout=20).text
            cands = re.findall(r'<meta[^>]+(?:property|name)=["\'](?:og:image|twitter:image)(?::url)?["\'][^>]*content=["\']([^"\']+)', doc, re.I)
            cands += re.findall(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]*(?:property|name)=["\'](?:og:image|twitter:image)', doc, re.I)
            # then the page's own large pictures (hero banners), skipping logos and icons
            cands += [u for u in re.findall(r'(?:src|data-src|srcset)=["\']([^"\' ]+\.(?:jpe?g|png|webp)[^"\' ]*)', doc, re.I)
                      if not re.search(r"logo|icon|sprite|favicon|avatar|flag|badge|payment|-\d{2}x\d{2}\.", u, re.I)]
        for u in dict.fromkeys(html.unescape(c) for c in cands):
            try:
                _save(urljoin(page, u), dest, fit=True, min_w=min_w, crop=crop)
            except Exception as e:  # noqa: BLE001  try the next candidate
                log.info("articles: skip %s: %s", u, e)
                continue
            cache[ck] = {"query": page, "credit": credit, "v": 3, "crop": crop}
            return {"image": f"article-img/{slug}/{key}.jpg", "credit": credit}
        return {}
    except Exception as e:  # noqa: BLE001
        log.warning("articles: no site picture for %s (%s): %s", ck, page, e)
        return {}


def _overlay(image, logo):
    """Company photo with its white logo on the left, like the brand pictures companies publish (N26 style)."""
    from PIL import Image
    src, mark = OUT.parent / image, OUT.parent / logo
    if not (src.exists() and mark.exists()):
        return image
    im = Image.open(src).convert("RGB")
    w, h = im.size
    shade = Image.new("L", (w, h), 0)
    for x in range(int(w * .6)):
        a = int(150 * (1 - x / (w * .6)))
        shade.paste(a, (x, 0, x + 1, h))
    im = Image.composite(Image.new("RGB", (w, h), (20, 16, 30)), im, shade)
    lg = Image.open(mark).convert("RGBA")
    lw = int(w * .40); lg = lg.resize((lw, round(lg.height * lw / lg.width)), Image.LANCZOS)
    im.paste(lg, (int(w * .07), (h - lg.height) // 2), lg)
    out = src.with_name(src.stem + "-brand.jpg")
    im.save(out, "JPEG", quality=86, progressive=True)
    return image.rsplit("/", 1)[0] + "/" + out.name


def _avatar(slug, image, url, key):
    """Our card with the account's own profile picture (logo, cover art or illustration) in the right-hand slot."""
    from io import BytesIO
    from PIL import Image, ImageDraw
    card = OUT.parent / image
    if not card.exists():
        return None
    raw = IMG / slug / f"{key}-avatar.png"
    try:
        if not raw.exists():
            Image.open(BytesIO(http_get(url, timeout=20).content)).convert("RGBA").save(raw)
        av = Image.open(raw).convert("RGBA")
    except Exception as e:  # noqa: BLE001  keep our plain card
        log.warning("articles: no avatar for %s/%s: %s", slug, key, e)
        return None
    im = Image.open(card).convert("RGB")
    box, cx, cy = 340, 930, 370
    if abs(av.width / av.height - 1) < .15:  # square profile picture: a circle
        av = av.resize((box, box), Image.LANCZOS)
        mask = Image.new("L", (box * 4, box * 4), 0); ImageDraw.Draw(mask).ellipse((0, 0, box * 4, box * 4), fill=255)
        mask = mask.resize((box, box), Image.LANCZOS)
        ring = Image.new("L", (box * 4 + 48, box * 4 + 48), 0); ImageDraw.Draw(ring).ellipse((0, 0, box * 4 + 48, box * 4 + 48), fill=255)
        ring = ring.resize((box + 12, box + 12), Image.LANCZOS)
        im.paste((255, 255, 255), (cx - (box + 12) // 2, cy - (box + 12) // 2), ring)
    else:  # wide banner or cover: fit it in a rounded box
        r = min(box * 1.2 / av.width, box / av.height)
        av = av.resize((round(av.width * r), round(av.height * r)), Image.LANCZOS)
        mask = Image.new("L", (av.width * 4, av.height * 4), 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, av.width * 4, av.height * 4), 96, fill=255)
        mask = mask.resize(av.size, Image.LANCZOS)
    a = av.getchannel("A"); mask = Image.composite(mask, Image.new("L", av.size, 0), a)
    im.paste(av.convert("RGB"), (cx - av.width // 2, cy - av.height // 2), mask)
    out = card.with_name(card.stem + "-av.jpg")
    im.save(out, "JPEG", quality=88, progressive=True)
    return image.rsplit("/", 1)[0] + "/" + out.name


def load_all():
    """Published articles, newest first, with pictures resolved."""
    cache = load_json(STATE / "article_images.json", {})
    today = datetime.now(timezone.utc).date().isoformat()
    out = []
    for f in sorted(SRC.glob("*.json")):
        a = load_json(f)
        if not a or a.get("draft"):
            continue
        if str(a.get("date", "9999"))[:10] > today or (a.get("publish_at") and str(a["publish_at"]) > datetime.now(timezone.utc).isoformat()):  # "publish_at" (UTC ISO time): hold until that minute
            if not a.get("preview"):
                continue
            a["_preview"] = True  # future article with "preview": true: page reachable by link only, not listed
        slug = a.setdefault("slug", f.stem)
        if not a.get("author"):  # team editor; set "author" in the JSON, otherwise one is picked from the slug
            a["author"] = AUTHORS[int(hashlib.md5(slug.encode()).hexdigest(), 16) % len(AUTHORS)]
        if a.get("hero_video"):  # a video in the hero slot; hero_photo stays as its poster and as the share image
            a["hero_video"] = f"article-img/{slug}/{a['hero_video']}"
        if a.get("hero_photo"):  # our own photo, kept in site/article-img/<slug>/
            a.update(hero_image=f"article-img/{slug}/{a['hero_photo']}", hero_credit=a.get("hero_credit") or {"own": True, "author": "CompareMalta.ai"})
        else:
            a.update({f"hero_{k}": v for k, v in _picture(slug, "hero", a.get("hero_query"), cache).items()})
            if a.get("hero_image"):  # version the URL so a changed hero is not served from browser or CDN cache
                a["hero_image"] += "?v=" + hashlib.md5(str(a.get("hero_query")).encode()).hexdigest()[:8]
        if a.get("sponsor"):
            _sponsor_logo(slug, a["sponsor"])
        n = 0
        for sec in a.get("sections", []):
            for it in sec.get("items", []):
                n += 1
                it.update((it.get("image_site") and _site_picture(slug, f"{n:02d}", it["image_site"], cache, it.get("image_credit_url") or ("https://openlibrary.org" if it.get("cover") else it.get("url")), it.get("image_crop"), it.get("image_min_w") or (280 if it.get("cover") else 600))) or _picture(slug, f"{n:02d}", it.get("image_query"), cache))
                if it.get("image_overlay") and str(it.get("image", "")).startswith("article-img/"):
                    it["image"] = _overlay(it["image"], it["image_overlay"])
                if it.get("image_avatar") and str(it.get("image", "")).startswith("article-img/"):
                    av = _avatar(slug, it["image"], it["image_avatar"], f"{n:02d}")
                    if av:
                        it["image"] = av
        out.append(a)
    save_json(STATE / "article_images.json", cache)
    out.sort(key=lambda a: a["date"], reverse=True)
    return out


def run(status):
    arts = load_all()
    (OUT / "articles").mkdir(parents=True, exist_ok=True)
    keep = set()
    for a in arts:
        save_json(OUT / "articles" / f"{a['slug']}.json", a)
        keep.add(f"{a['slug']}.json")
    for f in (OUT / "articles").glob("*.json"):
        if f.name not in keep:
            f.unlink()
    index = [{k: a.get(k) for k in ("slug", "date", "topic", "title", "summary", "hero_image", "hero_credit", "kicker", "home_pin_until", "sponsor", "author")} for a in arts if not a.get("_preview")]
    save_json(OUT / "articles.json", {"updated": now_iso(), "items": index})
    pics = sum(1 for a in arts for s in a.get("sections", []) for i in s.get("items", []) if i.get("image"))
    status.ok("articles", len(arts), f"{len(arts)} articles, {pics} pictures")


# ---------- static pages (called from seo.run) ----------
AUTHORS = ["Olivia Baron", "Hiero Sanchez", "Kevin Falzon", "Patricia Van Der Boer"]

L = {
    "en": {"home": "Home", "today": "Malta today", "by": "Blue Pick · By {a}, CompareMalta.ai", "photos": "Photos", "sources": "Sources",
           "visit": "Website", "map": "Map", "read": "Read on CompareMalta.ai", "more": "More from Malta today"},
    "mt": {"home": "Paġna ewlenija", "today": "Malta llum", "by": "Blue Pick · Minn {a}, CompareMalta.ai", "photos": "Ritratti", "sources": "Sorsi",
           "visit": "Websajt", "map": "Mappa", "read": "Aqra fuq CompareMalta.ai", "more": "Aktar minn Malta llum"},
    "it": {"home": "Home", "today": "Malta oggi", "by": "Blue Pick · Di {a}, CompareMalta.ai", "photos": "Foto", "sources": "Fonti",
           "visit": "Sito web", "map": "Mappa", "read": "Leggi su CompareMalta.ai", "more": "Altro da Malta oggi"},
}
CSS = """.art-fig{margin:14px 0 18px}.art-fig img{width:100%;height:auto;border-radius:16px;display:block;box-shadow:0 10px 30px rgba(13,42,74,.12)}.art-fig figcaption{margin-top:6px}.art-video{margin:14px 0 18px}.art-video video{width:100%;aspect-ratio:16/9;border-radius:16px;background:#0b1a33;display:block;box-shadow:0 10px 30px rgba(13,42,74,.18)}.art-video figcaption{margin-top:6px}.art-promo.art-tip.art-gold,.art-promo.art-gold{max-width:760px;margin:26px auto;padding:16px 18px;grid-template-columns:280px 1fr;gap:20px;align-items:center;border:2px solid transparent;border-radius:18px;background:linear-gradient(#fffaf0,#fffaf0) padding-box,linear-gradient(90deg,#a87400,#ffd700,#fff4b8,#d4a017,#ffd700,#a87400) border-box;background-size:100% 100%,300% 100%;animation:tipflow 5s linear infinite,goldglow 3s ease-in-out infinite}@keyframes goldglow{0%,100%{box-shadow:0 0 12px rgba(255,190,0,.35)}50%{box-shadow:0 0 28px rgba(255,190,0,.75),0 0 56px rgba(255,215,0,.3)}}@keyframes tipflow{from{background-position:0 0,0 0}to{background-position:0 0,300% 0}}.art-gold .ph{aspect-ratio:16/10;border-radius:12px;overflow:hidden;background:#0f1a2b}.art-gold .ph img{width:100%;height:100%;object-fit:cover;padding:0}.art-gold .eyebrow,.art-gold .seo-muted b{color:#a16207;letter-spacing:.08em;text-transform:uppercase;font-size:12px}.art-gold h3{font-size:20px;margin:0 0 6px}@media (max-width:640px){.art-promo.art-tip.art-gold,.art-promo.art-gold{grid-template-columns:1fr}}@media (prefers-reduced-motion:reduce){.art-promo.art-gold{animation:none;box-shadow:0 0 18px rgba(255,190,0,.5)}}.art-promo{background:#fff8ec;border:1px dashed #e3b86a;border-radius:16px;padding:16px;margin:12px 0}.art-spon-card{margin:28px 0 8px;padding:18px 22px;border:1px solid #c9d6ea;border-radius:16px;background:#f3f7fd}.art-hero{border-radius:18px;overflow:hidden;margin:18px 0 6px;aspect-ratio:16/10;background:#0d2a4a}.art-hero img,.art-item img{width:100%;height:100%;object-fit:cover;display:block}.art-hero.vid{aspect-ratio:16/9}.art-hero video{width:100%;height:100%;display:block;background:#0d2a4a}
.art-credit{font-size:12px;color:#5b6b80;margin:4px 0 18px}.art-credit a{color:inherit}
.art-body{font-size:17px;line-height:1.65;color:#22324a;max-width:760px}
.art-sec h2{font-family:'Space Grotesk',Inter,sans-serif;color:#0d2a4a;font-size:26px;margin:36px 0 6px}
.art-item{display:grid;grid-template-columns:minmax(0,300px) 1fr;gap:18px;align-items:start;border-top:1px solid #e6ebf2;padding:18px 0}
.art-item .ph{aspect-ratio:16/10;border-radius:12px;overflow:hidden;background:#eef3fb;position:relative}
.art-item .rk{position:absolute;left:10px;top:10px;background:#0d2a4a;color:#fff;font-weight:700;border-radius:999px;min-width:34px;height:34px;display:grid;place-items:center}
.art-item h3{margin:0 0 4px;font-size:21px;color:#0d2a4a}.art-item .meta{font-size:13.5px;color:#5b6b80;margin-bottom:8px}
.art-badge{display:inline-block;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px;margin-right:6px;background:#fdecef;color:#b3122e}
.art-badge.bib{background:#fff4e0;color:#9a5b00}.art-badge.other{background:#eef3fb;color:#2b4cc4}
.art-item.nophoto{grid-template-columns:1fr}
.art-mx{width:100%;border-collapse:collapse;font-size:14.5px;background:#fff}.art-mx th,.art-mx td{padding:10px 12px;border-bottom:1px solid #e6ebf2;text-align:center}
.art-mx th{background:#0d2a4a;color:#fff;font-size:13px}.art-mx td:first-child,.art-mx th:first-child{text-align:left}
.art-mx .sc{font-weight:700}.art-mx .s0{background:#fde2e2;color:#a01818}.art-mx .s1{background:#fdeadb;color:#a2460a}.art-mx .s2{background:#fff4d6;color:#8a5d00}
.art-mx .s3{background:#eef7dc;color:#4f6b10}.art-mx .s4{background:#dff3e6;color:#17713b}.art-mx .s5{background:#cdeeda;color:#0b5e2c}
.art-mx .tot{background:#0d2a4a;color:#fff}.art-mx tr.bench td{font-style:italic;opacity:.75}
@media(max-width:700px){.art-item{grid-template-columns:1fr}}"""


def _credit_txt(c, lang):
    if not c:
        return ""
    if c.get("parts"):
        ps = " · ".join(f'<a href="{html.escape(p["url"])}" rel="nofollow noopener" target="_blank">{html.escape(p["author"])}</a>, {html.escape(p["license"])}' for p in c["parts"])
        return f'{L[lang]["photos"]}: CompareMalta.ai · {ps} (Wikimedia Commons)'
    if c.get("own"):
        return f'{L[lang]["photos"]}: CompareMalta.ai'
    if c.get("site"):
        return f'{L[lang]["photos"]}: <a href="{html.escape(c["url"])}" rel="noopener" target="_blank">{html.escape(c["site"])}</a>'
    lic = html.escape(c.get("license", ""))
    return f'{L[lang]["photos"]}: <a href="{html.escape(c.get("url") or "#")}" rel="nofollow noopener" target="_blank">{html.escape(c.get("author", ""))}</a>, {lic}, Wikimedia Commons'


def static_pages(seo):
    """Yield (path_parts, html, md) for every article and language, using seo.py's page chrome."""
    arts = [load_json(f) for f in sorted((OUT / "articles").glob("*.json"))]
    arts = sorted([a for a in arts if a], key=lambda a: a["date"], reverse=True)  # previews get a page too, so link cards work before launch
    pages = []
    for a in arts:
        slug = a["slug"]
        alternates = {l: seo.url(l, f"articles/{slug}") for l in LANGS}
        for lang in LANGS:
            s = L[lang]
            title, summary = _txt(a["title"], lang), _txt(a["summary"], lang)
            canonical = alternates[lang]
            items_ld, body, md = [], [], [f"# {title}", "", summary, ""]
            rank = 0
            for sec in a.get("sections", []):
                h = _txt(sec.get("heading"), lang)
                ico = f'<img class="sec-ico" src="../../../{html.escape(sec["icon"])}" alt="" width="40" height="40">' if sec.get("icon") else ""
                body.append(f'<section class="art-sec"><h2>{ico}{html.escape(h)}</h2>')
                if sec.get("intro"):
                    body.append(f'<p class="art-body" style="white-space:pre-line">{html.escape(_txt(sec["intro"], lang))}</p>')
                md += [f"## {h}", ""]
                if sec.get("links"):
                    body.append('<p class="art-acts">' + " ".join((f'<a class="btn blue" href="{html.escape(x["url"].replace("/en/", f"/{lang}/"))}">{html.escape(_txt(x["label"], lang))} →</a>' if x.get("href") else f'<a class="btn" href="{html.escape(x["url"])}" target="_blank" rel="noopener">{html.escape(_txt(x["label"], lang))} ↗</a>') for x in sec["links"]) + "</p>")
                sv = sec.get("video")
                if sv:
                    body.append(f'<figure class="art-video"><video src="../../../{html.escape(sv["src"])}" poster="../../../{html.escape(sv.get("poster") or "")}" controls playsinline preload="none"></video>'
                                + (f'<figcaption class="seo-muted">{html.escape(_txt(sv.get("caption"), lang))}</figcaption>' if sv.get("caption") else "") + '</figure>')
                    md += [f"[Video](https://comparemalta.ai/{sv['src']})", ""]
                sf = sec.get("figure")  # a chart or picture inside a section: {src, alt, caption}
                if sf:
                    body.append(f'<figure class="art-fig"><img src="../../../{html.escape(sf["src"])}" alt="{html.escape(_txt(sf.get("alt"), lang))}" loading="lazy">'
                                + (f'<figcaption class="seo-muted">{html.escape(_txt(sf.get("caption"), lang))}</figcaption>' if sf.get("caption") else "") + '</figure>')
                    md += [f"![{_txt(sf.get('alt'), lang)}](https://comparemalta.ai/{sf['src']})", ""]
                tb = sec.get("table")
                if tb:
                    def _cell(c):
                        v = c if isinstance(c, dict) and "en" not in c else {"p": c}
                        return ("n/a" if v.get("p") is None else _txt(v["p"], lang)), _txt(v.get("n"), lang) if v.get("n") else ""
                    th = "".join(f'<th>{html.escape(_txt(c["label"], lang))}<br><small>{html.escape(_txt(c.get("sub"), lang) if c.get("sub") else "")}</small></th>' for c in tb["columns"])
                    if tb.get("total"): th += f'<th>{html.escape(_txt(tb["total"], lang))}</th>'
                    trs = ""
                    for r in tb["rows"]:
                        tds = "".join(f'<td{" class=best" if i in r.get("best", []) else ""}>{html.escape(_cell(c)[0])}<br><small>{html.escape(_cell(c)[1])}</small></td>' for i, c in enumerate(r["cells"]))
                        if tb.get("total"): tds += f'<td class="tot">{"n/a" if r.get("sum") is None else "€%.2f" % r["sum"]}</td>'
                        trs += f'<tr><td><b>{_named(_txt(r["name"], lang), r.get("url"))}</b></td>{tds}</tr>'
                    body.append(f'<div class="seo-scroll"><table class="art-mx"><thead><tr><th></th>{th}</tr></thead><tbody>{trs}</tbody></table></div>')
                    if tb.get("note"): body.append(f'<p class="seo-muted">{html.escape(_txt(tb["note"], lang))}</p>')
                    md += ["| | " + " | ".join(_txt(c["label"], lang) for c in tb["columns"]) + (" | " + _txt(tb["total"], lang) if tb.get("total") else "") + " |", "|---" * (len(tb["columns"]) + 1 + bool(tb.get("total"))) + "|"]
                    md += [f"| {_txt(r['name'], lang)} | " + " | ".join(_cell(c)[0] for c in r["cells"]) + ((" | n/a" if r.get("sum") is None else " | €%.2f" % r["sum"]) if tb.get("total") else "") + " |" for r in tb["rows"]]
                    md.append("")
                if sec.get("calc") == "loan":  # the app's loan calculator, inline so shared links work without the app
                    d = sec.get("calc_defaults") or {}
                    lb = {"en": ("Amount (€)", "Interest rate (% p.a.)", "Term (years)", "Upfront fees (€)", "Monthly instalment", "Total repaid", "Total interest", "APRC"),
                          "mt": ("Ammont (€)", "Rata tal-imgħax (% fis-sena)", "Terminu (snin)", "Miżati bil-quddiem (€)", "Pagament fix-xahar", "Total imħallas", "Imgħax totali", "APRC"),
                          "it": ("Importo (€)", "Tasso d'interesse (% annuo)", "Durata (anni)", "Spese iniziali (€)", "Rata mensile", "Totale rimborsato", "Interessi totali", "TAEG")}[lang]
                    fl = "".join(f'<label style="display:block;margin:8px 0 2px;font-size:14px">{lb[i]}</label><input id="lc{i}" type="number" step="any" value="{v}" style="width:100%;padding:8px;border:1px solid #ccd;border-radius:8px">'
                                 for i, v in enumerate((d.get("amount", 15000), d.get("rate", 6.5), d.get("years", 5), d.get("fee", 0))))
                    body.append(f'<div class="art-calc" style="max-width:520px;border:1px solid #dde;border-radius:16px;padding:18px 20px;margin:14px 0;background:#fff">{fl}<div id="lco" style="margin-top:14px;font-size:15px"></div></div>'
                                + '<script>(function(){var g=function(i){return parseFloat(document.getElementById("lc"+i).value)||0},L=' + json.dumps(lb[4:]) + ',f=function(x){return x.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})};'
                                + 'function c(){var P=g(0),R=g(1),Y=g(2),F=g(3),n=Math.round(Y*12),r=R/1200,o=document.getElementById("lco");if(!(P>0)||!(n>0)||R<0||R>25){o.textContent="";return}'
                                + 'var m=r?P*r/(1-Math.pow(1+r,-n)):P/n,lo=0,hi=.05;for(var k=0;k<60;k++){var mid=(lo+hi)/2,pv=0;for(var j=1;j<=n;j++)pv+=m/Math.pow(1+mid,j);pv>P-F?lo=mid:hi=mid}'
                                + 'o.innerHTML="<div style=\\"font-size:13px;color:#667\\">"+L[0]+"</div><div style=\\"font:700 34px/1.1 sans-serif;color:#14337a\\">€"+f(m)+"</div><div>"+L[1]+": <b>€"+f(m*n+F)+"</b></div><div>"+L[2]+": <b>€"+f(m*n-P)+"</b></div><div>"+L[3]+": <b>"+f((Math.pow(1+lo,12)-1)*100)+"%</b></div>"}'
                                + 'for(var i=0;i<4;i++)document.getElementById("lc"+i).oninput=c;c()})()</script>')
                mx = sec.get("matrix")
                if mx:
                    cols, top = mx["columns"], mx.get("max", 5)
                    avg = lambda sc: sum(sc[c["key"]] for c in cols) / len(cols)
                    th = "".join(f'<th title="{html.escape(_txt(c.get("help"), lang))}">{html.escape(_txt(c["label"], lang))}</th>' for c in cols)
                    rows = mx["rows"] + ([dict(mx["benchmark"], bench=True)] if mx.get("benchmark") else [])
                    trs = "".join(
                        f'<tr{" class=bench" if r.get("bench") else ""}><td><b>{_named(_txt(r["name"], lang), r.get("url"))}</b><br><small>{html.escape(r.get("sub", ""))}</small></td>'
                        + "".join(f'<td class="sc s{r["scores"][c["key"]]}">{r["scores"][c["key"]]}</td>' for c in cols)
                        + f'<td class="sc tot">{avg(r["scores"]) + 1e-9:.1f}</td></tr>' for r in rows)
                    body.append(f'<div class="seo-scroll"><table class="art-mx"><thead><tr><th></th>{th}<th>Overall</th></tr></thead><tbody>{trs}</tbody></table></div><p class="seo-muted">0 to {top}</p>')
                    md += ["| | " + " | ".join(_txt(c["label"], lang) for c in cols) + " | Overall |", "|---" * (len(cols) + 2) + "|"]
                    md += [f"| {_txt(r['name'], lang)} | " + " | ".join(str(r["scores"][c["key"]]) for c in cols) + f" | {avg(r['scores']) + 1e-9:.1f} |" for r in rows]
                    md.append("")
                for it in sec.get("items", []):
                    if it.get("promo"):
                        pv = html.escape(it.get("video") or ""); pn = html.escape(_txt(it["name"], lang))
                        pts = "".join(f"<li>{html.escape(_txt(x, lang))}</li>" for x in it.get("points", []))
                        pts = (f"<ul>{pts}</ul>" if pts else "") + (f'<p class="seo-muted">{html.escape(_txt(it["fine"], lang))}</p>' if it.get("fine") else "")
                        pacts = "".join(f'<a class="btn blue" href="{html.escape(x["url"])}" rel="noopener sponsored" target="_blank">{html.escape(_txt(x["label"], lang))} ↗</a> ' for x in it.get("actions", []))
                        body.append(f'<aside class="art-item art-promo{"" if pv else " art-tip"}{" art-rb" if it.get("rainbow") else ""}{" art-gold" if it.get("gold") else ""}">{f'<div class="ph"><a href="https://www.youtube.com/watch?v={pv}" rel="noopener sponsored" target="_blank"><img src="https://i.ytimg.com/vi/{pv}/hqdefault.jpg" alt="{pn}" loading="lazy" referrerpolicy="no-referrer"></a></div>' if pv else (f'<div class="ph"><img src="../../../{it["image"]}" alt="{pn}" loading="lazy"></div>' if it.get("image") else "")}<div><p class="seo-muted"><b>{html.escape(_txt(it.get("badge"), lang))}</b></p><h3>{_named(pn, it.get("url"))}</h3><p class="art-body">{html.escape(_txt(it.get("text"), lang))}</p>{pts}<p>{pacts}</p></div></aside>')
                        continue
                    rank += 1
                    # names and places may be plain text or {"en":..,"mt":..,"it":..}
                    it = dict(it, name=_txt(it["name"], lang), locality=_txt(it.get("locality"), lang),
                              price=_txt(it.get("price"), lang), image_alt=_txt(it.get("image_alt"), lang))
                    badge = _txt(it.get("badge"), lang)
                    bcls = "art-badge " + html.escape(it.get("badge_kind") or "")
                    img = f'<img src="../../../{it["image"]}" alt="{html.escape(it.get("image_alt") or it["name"])}" loading="lazy">' if it.get("image") else ""
                    links = " · ".join(x for x in [
                        f'<a href="{html.escape(it["url"])}" rel="noopener" target="_blank">{s["visit"]} ↗</a>' if it.get("url") else "",
                        "" if it.get("no_map") else f'<a href="https://www.google.com/maps/search/?api=1&query={quote(it["name"] + ", " + it.get("locality", "") + ", Malta")}" rel="noopener" target="_blank">{s["map"]} ↗</a>'] if x)
                    acts = "".join(f'<p style="margin:6px 0"><a class="btn blue" href="{html.escape(x["url"])}" rel="noopener" target="_blank">{html.escape(_txt(x["label"], lang))} ↗</a></p>' for x in it.get("actions", []))
                    vid = it.get("video")
                    ph = (f'<div class="ph"><a href="https://www.youtube.com/watch?v={html.escape(vid)}" rel="noopener" target="_blank"><img src="https://i.ytimg.com/vi/{html.escape(vid)}/hqdefault.jpg" alt="{html.escape(it["name"])} trailer" loading="lazy" referrerpolicy="no-referrer"></a><span class="rk">{rank}</span></div>' if vid
                          else "" if it.get("no_photo") else f'<div class="ph">{img}<span class="rk">{rank}</span></div>')
                    body.append(f'''<article class="art-item{" nophoto" if it.get("no_photo") and not vid else ""}">{ph}<div>
<h3>{_named(it["name"], it.get("url"))}</h3><div class="meta"><span class="{bcls}">{html.escape(badge)}</span>{" · ".join(html.escape(x) for x in [it.get("locality", ""), _txt(it.get("cuisine"), lang), it.get("price", "")] if x)}</div>
<p class="art-body" style="margin:0 0 8px">{html.escape(_txt(it.get("text"), lang))}</p>{"<ul>" + "".join(f"<li>{html.escape(_txt(x, lang))}</li>" for x in it.get("points", [])) + "</ul>" if it.get("points") else ""}{acts}<div class="seo-muted">{links}</div>
<div class="art-credit">{_credit_txt(it.get("credit"), lang)}</div></div></article>''')
                    md += [f"{rank}. **{it['name']}** ({badge}), {it.get('locality', '')}: {_txt(it.get('text'), lang)}", ""]
                    md += [f"   [{_txt(x['label'], lang)}]({x['url']})" for x in it.get("actions", [])]
                    items_ld.append({"@type": "ListItem", "position": rank, "item": {"@type": it.get("schema_type") or "Place", "name": it["name"],
                                     "address": {"@type": "PostalAddress", "addressLocality": it.get("locality", ""), "addressCountry": "MT"},
                                     **({"url": it["url"]} if it.get("url") else {})}})
                body.append("</section>")
            if a.get("outro"):
                body.append(f'<p class="art-body" style="margin-top:28px">{html.escape(_txt(a["outro"], lang))}</p>')
                md += [_txt(a["outro"], lang), ""]
            ol = a.get("outro_links") or []
            if ol:
                body.append('<p class="art-acts">' + " ".join(f'<a class="btn blue" href="{html.escape(x["url"].replace("/en/", f"/{lang}/"))}">{html.escape(_txt(x["label"], lang))} →</a>' for x in ol) + "</p>")
                md += [f"[{_txt(x['label'], lang)}]({x['url'].replace('/en/', f'/{lang}/')})" for x in ol] + [""]
            CK = {"en": ("Check your bill", "Upload your card payment (POS) statement, or your mobile or internet bill. Blue reads the prices, you check them, and we show what you would pay with the providers we compare.", "Check my bill"),
                  "mt": ("Iċċekkja l-kont tiegħek", "Tella' l-istqarrija tal-ħlas bil-karta (POS), jew il-kont tal-mowbajl jew tal-internet. Blue jaqra l-prezzijiet, inti tiċċekkjahom, u nuruk kemm tħallas mal-fornituri li nqabblu.", "Iċċekkja l-kont"),
                  "it": ("Controlla la tua bolletta", "Carica l'estratto conto dei pagamenti con carta (POS) o la bolletta del cellulare o di internet. Blue legge i prezzi, tu li controlli e ti mostriamo quanto pagheresti con i fornitori che confrontiamo.", "Controlla la bolletta")}[lang]
            body.append(f'<aside class="art-spon-card"><p class="seo-muted"><b>{CK[0]}</b></p><p class="art-body">{html.escape(CK[1])}</p><p><a class="btn blue" href="/?lang={lang}#check">{CK[2]} →</a></p></aside>')
            sp = a.get("sponsor")
            if sp and sp.get("card") is not False:
                body.append(f'<aside class="art-spon-card"><p class="seo-muted"><b>{html.escape(_txt(sp["label"], lang))} {html.escape(sp["name"])}</b></p><p class="art-body">{html.escape(_txt(sp["text"], lang))}</p><p><a class="btn blue" href="{html.escape(sp["url"])}" rel="noopener sponsored" target="_blank">{html.escape(_txt(sp["cta"], lang))} ↗</a></p></aside>')
                md += [f"*{_txt(sp['label'], lang)} [{sp['name']}]({sp['url']})*: {_txt(sp['text'], lang)}", ""]
            srcs = a.get("sources") or []
            if srcs:
                body.append(f'<p class="seo-muted" style="margin-top:22px"><b>{s["sources"]}:</b> ' + " · ".join(
                    f'<a href="{html.escape(x["url"])}" rel="nofollow noopener" target="_blank">{html.escape(x["name"])}</a>' for x in srcs) + "</p>")
                md += [f"{s['sources']}: " + ", ".join(f"[{x['name']}]({x['url']})" for x in srcs), ""]
            hero = a.get("hero_image")
            ld = [{"@context": "https://schema.org", "@type": "NewsArticle", "headline": title, "description": summary,
                   "datePublished": a["date"], "dateModified": a.get("updated", a["date"]), "inLanguage": lang,
                   "mainEntityOfPage": canonical, "author": {"@type": "Person", "name": a["author"], "worksFor": {"@id": f"{seo.BASE}/#org"}}, "publisher": seo.ORG,
                   **({"image": f"{seo.BASE}/{hero}"} if hero else {})},
                  {"@context": "https://schema.org", "@type": "ItemList", "name": title, "itemListElement": items_ld},
                  {"@context": "https://schema.org", **seo.crumbs([(s["home"], seo.url(lang)), (s["today"], seo.url(lang)), (title, canonical)])}]
            kw = _txt(a.get("keywords"), lang) if a.get("keywords") else ""
            if kw:
                ld[0]["keywords"] = kw
            faq = [(_txt(x["q"], lang), _txt(x["a"], lang)) for x in (a.get("faq") or [])]
            if faq:
                ld.append({"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": lang,
                           "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": t}} for q, t in faq]})
            page = seo.head(lang, f"{title} | CompareMalta.ai", summary, canonical, alternates, 3, ld, md_href=canonical + "index.md",
                            image=(hero if "?" in hero else f"{hero}?v=" + hashlib.md5(str(a.get("hero_query") or a.get("hero_photo")).encode()).hexdigest()[:8]) if hero else f"og/{lang}/articles.png", wh=(960, 600) if hero else (1200, 630), og_type="article")
            page = page.replace("</style>", CSS + "</style>", 1)
            spo = a.get("sponsor")
            spon_by = (' · ' + html.escape(_txt(spo["label"], lang)) + ' <a href="' + html.escape(spo["url"]) + '" rel="noopener sponsored" target="_blank">' + html.escape(spo["name"]) + '</a>') if spo else ""
            page += seo.topbar(lang, 3, alternates, [])
            page += f'''<main class="wrap seo-main"><p class="eyebrow">{html.escape(_txt(a.get("kicker"), lang) or s["today"])} · {seo.date_txt(a["date"], lang)}</p>
<h1 class="seo-h1">{html.escape(title)}</h1><p class="seo-intro">{html.escape(summary)}</p><p class="seo-muted">{s["by"].format(a=html.escape(a["author"]))}{spon_by}</p>
{f'<div class="art-hero vid"><video src="../../../{a["hero_video"]}" poster="../../../{hero}" controls playsinline preload="metadata" aria-label="{html.escape(title)}"></video></div>' if a.get("hero_video") else (f'<div class="art-hero"><img src="../../../{hero}" alt="{html.escape(title)}"></div><div class="art-credit">{_credit_txt(a.get("hero_credit"), lang)}</div>' if hero else "")}
{"".join(f'<p class="art-body">{html.escape(p)}</p>' for p in _txt(a.get("intro"), lang).split(chr(10)) if p.strip())}
{"".join(body)}
<p style="margin:30px 0"><a class="btn blue" href="../../../?lang={lang}#article/{slug}">{s["read"]}</a></p></main>'''
            page += seo.footer(lang, 3, {})
            pages.append(((lang, "articles", slug), page, "\n".join(md)))
    # archive index: /<lang>/articles/
    T = {"en": ("Blue's picks", "Guides, rankings and deep dives from CompareMalta.ai to help you live, eat and bank better in Malta."),
         "mt": ("L-għażliet ta' Blue", "Gwidi, klassifiki u analiżi minn CompareMalta.ai biex tgħix, tiekol u tibbankja aħjar f'Malta."),
         "it": ("Le scelte di Blue", "Guide, classifiche e approfondimenti di CompareMalta.ai per vivere, mangiare e gestire i soldi meglio a Malta.")}
    if arts:
        alternates = {l: seo.url(l, "articles") for l in LANGS}
        for lang in LANGS:
            title, lead = T[lang]
            canonical = alternates[lang]
            cards = "".join(f'''<a class="seo-card" href="{a["slug"]}/">{f'<img src="../../{a["hero_image"]}" alt="" loading="lazy" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:8px">' if a.get("hero_image") else ""}<small>{html.escape(_txt(a.get("topic"), lang))} · {seo.date_txt(a["date"], lang)}</small><b>{html.escape(_txt(a["title"], lang))}</b><small>{html.escape(_txt(a["summary"], lang))}</small></a>''' for a in arts)
            ld = [{"@context": "https://schema.org", "@type": "Blog", "name": f"{title} | CompareMalta.ai", "url": canonical, "inLanguage": lang, "publisher": seo.ORG,
                   "blogPost": [{"@type": "BlogPosting", "headline": _txt(a["title"], lang), "datePublished": a["date"], "url": seo.url(lang, f"articles/{a['slug']}")} for a in arts]}]
            page = seo.head(lang, f"{title} | CompareMalta.ai", lead, canonical, alternates, 2, ld, md_href=canonical + "index.md", image=f"og/{lang}/articles.png")
            page += seo.topbar(lang, 2, alternates, [])
            page += f'''<main class="wrap seo-main"><p class="eyebrow">{L[lang]["today"]}</p><h1 class="seo-h1">{html.escape(title)}</h1><p class="seo-intro">{html.escape(lead)}</p>
<div class="seo-grid" style="margin:24px 0 40px">{cards}</div><p><a class="btn blue" href="../../?lang={lang}#articles">{L[lang]["read"]}</a></p></main>'''
            page += seo.footer(lang, 2, {})
            md = "\n".join([f"# {title}", "", lead, ""] + [f"- [{_txt(a['title'], lang)}]({seo.url(lang, 'articles/' + a['slug'])}) ({a['date'][:10]}): {_txt(a['summary'], lang)}" for a in arts])
            pages.append(((lang, "articles"), page, md))
    return pages, (["articles"] if arts else []) + [f"articles/{a['slug']}" for a in arts]
