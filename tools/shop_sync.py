#!/usr/bin/env python3
"""Keep the shop page's Google markup in step with WARD's stock files.

WARD (the shop assistant, pq-assistant) writes two small files when the owner tells him about a sale or a bulk order:

  assets/js/shop-stock.js     which items are sold out ("out" = Coming soon) or removed ("hide"),
                              and prices changed through WARD (PQ_PRICES)
  assets/js/shop-listings.js  items WARD listed from bulk orders

The page itself reads those files in the browser. This script makes the Product markup (JSON-LD) on
drone-shop-atlanta.html say the same thing, so Google and the Merchant Center feed (tools/make_merchant_feed.py,
which reads that markup) never offer something that's sold out:

  - every Offer of the hand-written products gets availability OutOfStock when all the items it covers are sold
    out or removed, InStock otherwise, and WARD's price when he changed the price of every item it covers (only
    those lines of each Offer are touched; the Merchant feed leaves out removed items, see hidden_offers());
  - WARD's listings get their own markup block between the "WARD listings markup" comments, rewritten each time.

Run by the GitHub Action every 10 minutes, before the feed. Safe to run any time: it changes nothing when the
page already matches.  python3 tools/shop_sync.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGE = ROOT / "drone-shop-atlanta.html"
SITE = "https://pq-robotics.com/"
PAGE_URL = SITE + "drone-shop-atlanta.html"
SCHEMA = "https://schema.org/"

# (product anchor, offer name) on the page -> the order form items (WARD's skus) that Offer covers.
# The A1's Offer has no name of its own.
OFFERS = {
    ("a1", None): ["a1"],
    # the drones and the Neo case, priced on Shop control (2026-12-23)
    ("item-mini3-used", "Drone only, used"): ["mini3-used"],
    ("item-mini4pro", "Drone only"): ["mini4pro"],
    ("item-mini3", "Drone only"): ["mini3"],
    ("item-neo", "Fly More Combo"): ["neo"],
    ("item-mavic4pro", "Drone only"): ["mavic4pro"],
    ("item-mini5pro-used", "Drone only, used"): ["mini5pro-used"],
    ("item-neo-case", "Case"): ["neo-case"],
    ("item-rc2", "RC 2"): ["rc2"],
    ("item-rc-n", "RC-N1"): ["rc-n1"],
    ("item-mini4pro-arms", "Per arm"): ["mini4pro-arm-front-left", "mini4pro-arm-front-right",
                                        "mini4pro-arm-rear-left", "mini4pro-arm-rear-right"],
    ("item-mini5pro-arms", "Front arm"): ["mini5pro-arm-front-left", "mini5pro-arm-front-right"],
    ("item-mini5pro-arms", "Rear arm"): ["mini5pro-arm-rear-left", "mini5pro-arm-rear-right"],
    ("item-mini3-arms", "Front arm"): ["mini3pro-arm-front-left", "mini3pro-arm-front-right"],
    ("item-mini3-arms", "Rear arm"): ["mini3pro-arm-rear-left", "mini3pro-arm-rear-right"],
    ("item-axis-springs", "Single axis"): ["axis-springs"],
    ("item-axis-springs", "Kit of 2 with tools"): ["axis-springs-kit"],
    ("item-mini4pro-case", "Case"): ["mini4pro-case"],
    ("item-mini4pro-batteries", "Full set"): ["mini4pro-batteries"],
    ("item-mini4pro-batteries", "Single battery"): ["mini4pro-battery"],
    ("item-mini4pro-batteries", "Plus battery"): ["battery-plus"],
    ("item-mini4pro-batteries", "Charging hub"): ["charging-hub"],
    ("item-propellers", "Mini 3 pair"): ["prop-pair-mini3"],
    ("item-propellers", "Mini 3 Pro pair"): ["prop-pair-mini3pro"],
    ("item-propellers", "Mini 4 Pro pair"): ["prop-pair-mini4pro"],
    ("item-inspire2-drop-kit", "Drop kit"): ["inspire2-drop-kit"],
    ("item-gimbal-dampers", "Pair"): ["gimbal-dampers"],
    # gimbal covers and side caps: WARD listings until 2026-12-21, now built into the page
    ("item-mini-4-pro-gimbal-protector", "Mini 4 Pro (clear)"): ["mini-4-pro-gimbal-protector"],
    ("item-mini-4-pro-gimbal-protector", "Mini 5 Pro (clear)"): ["mini-5-pro-gimbal-protector"],
    ("item-mini-4-pro-gimbal-protector", "Mini 3 (clear)"): ["mini-3-gimbal-protector"],
    ("item-mini-4-pro-gimbal-protector", "Mini 3 Pro (white)"): ["mini-3-pro-gimbal-cover-white"],
    ("item-mini-4-pro-gimbal-protector", "Mini 2 (clear)"): ["mini-2-gimbal-protector"],
    ("item-gimbal-side-caps", "Mini 3 · Left"): ["gimbal-side-cap-mini3-l"],
    ("item-gimbal-side-caps", "Mini 3 · Right"): ["gimbal-side-cap-mini3-r"],
    ("item-gimbal-side-caps", "Mini 3 Pro · Left"): ["gimbal-side-cap-mini3pro-l"],
    ("item-gimbal-side-caps", "Mini 3 Pro · Right"): ["gimbal-side-cap-mini3pro-r"],
    ("item-gimbal-side-caps", "Mini 4 Pro · Left"): ["gimbal-side-cap-mini4pro-l"],
    ("item-gimbal-side-caps", "Mini 4 Pro · Right"): ["gimbal-side-cap-mini4pro-r"],
}
# The shop's product ids (window.PQ_EDITS keys) -> their anchor in the markup, for the condition switch.
PRODUCT_ANCHORS = {"a1": "a1", "mini3": "item-mini3", "neo": "item-neo",
                   "mini3-used": "item-mini3-used", "mini4pro": "item-mini4pro", "mavic4pro": "item-mavic4pro", "mini5pro-used": "item-mini5pro-used", "neo-case": "item-neo-case", "rc2": "item-rc2", "rc-n": "item-rc-n",
                   "m4arms": "item-mini4pro-arms", "m5arms": "item-mini5pro-arms", "m3arms": "item-mini3-arms",
                   "batt": "item-mini4pro-batteries", "case": "item-mini4pro-case", "springs": "item-axis-springs",
                   "dampers": "item-gimbal-dampers", "props": "item-propellers", "inspire2-drop": "item-inspire2-drop-kit",
                   "gimbal-covers": "item-mini-4-pro-gimbal-protector", "side-caps": "item-gimbal-side-caps"}
START = "<!-- WARD listings markup: written by tools/shop_sync.py from assets/js/shop-listings.js -->"
END = "<!-- /WARD listings markup -->"
BRANDS = ("DJI", "Antigravity", "HPRC", "Insta360", "Autel", "Potensic", "Holy Stone")


def whole(price) -> str:
    """Whole dollars, as the page shows them (owner, 2026-12-30: no cents): 84.99 -> "85.00"."""
    return f"{int(float(price) + 0.5)}.00"


def read_js(path: Path, name: str):
    """The JSON value in a file like `window.PQ_STOCK = {...};` (None if the file isn't there or isn't valid)."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError:
        return None
    m = re.search(r"(?:^|\n)window\." + name + r"\s*=\s*", text)
    if not m:
        return None
    end = text.find("\nwindow.", m.end())
    try:
        return json.loads(text[m.end():end if end > 0 else len(text)].strip().rstrip(";"))
    except ValueError:
        return None


def offer_spans(html: str):
    """(start, end, product anchor, offer name) for each Offer in the page's Product markup."""
    for block in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        text, base = block.group(1), block.start(1)
        products = [m.start() for m in re.finditer(r'"@type":\s*"Product"', text)] + [len(text)]
        for a, b in zip(products, products[1:]):
            part = text[a:b]
            offers = [m.start() for m in re.finditer(r'"@type":\s*"Offer"', part)] + [len(part)]
            head = part[:offers[0]]
            m = re.search(r'"url":\s*"' + re.escape(PAGE_URL) + r'#(item-[^"]+)"', head)
            anchor = m.group(1) if m else "a1"
            for s, e in zip(offers, offers[1:]):
                o = part[s:e]
                n = re.search(r'"name":\s*"([^"]*)"', o)
                name = None if anchor == "a1" else (n.group(1) if n else None)
                yield base + a + s, base + a + e, anchor, name


def listings_markup(listings: list, stock: dict) -> str:
    graph = []
    for p in listings:
        opts = [o for o in p["opts"] if len(o) > 2 and o[2] is not None]
        if not opts:
            continue  # no price yet: off the page, so off Google too
        images = [SITE + p["img"]] + [SITE + "assets/images/shop/" + g for g in p.get("gallery", [])[1:]]
        brand = next((b for b in BRANDS if p["name"].lower().startswith(b.lower())), "")
        desc = (p.get("blurb") or p["name"]).rstrip(". ") + "."
        if p.get("fits"):
            desc += " Fits " + ", ".join(p["fits"]) + "."
        desc += " In stock at our Atlanta shop. Reserve online and pick up at 6059 Boylston Dr NE, Suite 010."
        offers = []
        for sku, opt, price in ((o[0], o[1], o[2]) for o in opts):
            if stock.get(sku) == "hide":
                continue
            offer = {"@type": "Offer", "price": whole(price), "priceCurrency": "USD",
                     "availability": SCHEMA + ("OutOfStock" if stock.get(sku) == "out" else "InStock"),
                     "itemCondition": SCHEMA + ("NewCondition" if (p.get("cond") or "New") == "New" else "UsedCondition"),
                     "url": PAGE_URL + "#" + p["anchor"],
                     "seller": {"@id": PAGE_URL + "#shop"}, "availableAtOrFrom": {"@id": PAGE_URL + "#shop"}}
            if opt and opt != p["name"]:
                offer["name"] = opt
            offers.append(offer)
        if not offers:
            continue
        offer = offers[0] if len(offers) == 1 else offers
        item = {"@type": "Product", "name": p["name"], "description": desc, "image": images,
                "url": PAGE_URL + "#" + p["anchor"], "category": "Drone parts > " + (p.get("cat") or "Accessories"),
                "offers": offer}
        if brand:
            item["brand"] = {"@type": "Brand", "name": brand}
        graph.append(item)
    if not graph:
        return ""
    return ('<script type="application/ld+json">\n'
            + json.dumps({"@context": "https://schema.org", "@graph": graph}, indent=2, ensure_ascii=False)
            + "\n</script>\n")


def hidden_offers(stock: dict) -> set:
    """(anchor, offer name) of the hand-written Offers whose items WARD removed from the shop."""
    return {key for key, skus in OFFERS.items() if all(stock.get(k) == "hide" for k in skus)}


def conditions(edits: dict) -> dict:
    """anchor -> "NewCondition" / "UsedCondition" for the products whose condition was switched on WARD."""
    out = {}
    for pid, e in (edits or {}).items():
        if isinstance(e, dict) and pid in PRODUCT_ANCHORS and e.get("cond") in ("New", "Like new", "Used"):
            out[PRODUCT_ANCHORS[pid]] = "NewCondition" if e["cond"] == "New" else "UsedCondition"
    return out


def sync(html: str, stock: dict, listings: list, prices: dict | None = None, edits: dict | None = None) -> tuple[str, list]:
    prices = prices or {}
    conds = conditions(edits)
    notes, out, pos = [], [], 0
    ward = (html.index(START), html.index(END)) if START in html and END in html else (-1, -1)
    for s, e, anchor, name in offer_spans(html):
        if ward[0] < s < ward[1]:
            continue  # WARD's own block is written whole below
        skus = OFFERS.get((anchor, name))
        if skus is None:
            notes.append(f"note: no stock mapping for {anchor} / {name}; left as it is")
            continue
        want = "OutOfStock" if all(stock.get(k) in ("out", "hide") for k in skus) else "InStock"
        part = html[s:e]
        new = re.sub(r'("availability":\s*")https://schema\.org/\w+(")', r"\g<1>" + SCHEMA + want + r"\g<2>", part, count=1)
        if new != part:
            notes.append(f"{anchor} {name or ''}: {want}".replace("  ", " "))
        if skus and all(k in prices for k in skus):
            price = whole(min(float(prices[k]) for k in skus))
            newer = re.sub(r'("price":\s*")[\d.]+(")', r"\g<1>" + price + r"\g<2>", new, count=1)
            if newer != new:
                notes.append(f"{anchor} {name or ''}: price {price}".replace("  ", " "))
                new = newer
        if anchor in conds:
            newer = re.sub(r'("itemCondition":\s*")https://schema\.org/\w+(")', r"\g<1>" + SCHEMA + conds[anchor] + r"\g<2>", new, count=1)
            if newer != new:
                notes.append(f"{anchor} {name or ''}: {conds[anchor]}".replace("  ", " "))
                new = newer
        out += [html[pos:s], new]
        pos = e
    out.append(html[pos:])
    html = "".join(out)
    if START in html and END in html:
        a, b = html.index(START) + len(START), html.index(END)
        block = "\n" + listings_markup(listings, stock)
        if html[a:b] != block:
            html = html[:a] + block + html[b:]
            notes.append(f"WARD listings markup: {len(listings)} item(s)")
    return html, notes


def order_form(html: str, prices: dict) -> tuple[str, list]:
    """The order form's written prices follow WARD's. Shoppers always saw his (the page's script swaps them in), but
    search and AI tools read the page without the script and kept the old ones ($59 arms, 2026-12-30)."""
    notes = []

    def one(m):
        sku = m.group(2)
        if prices.get(sku) is None:
            return m.group(0)
        n = int(float(prices[sku]) + 0.5)
        label = re.sub(r"(\$[\d,]+(\.\d\d)?|price coming soon)\s*$", f"${n:,}", m.group(5))
        new = f'{m.group(1)}{sku}{m.group(3)}{n}{m.group(4)}{label}</option>'
        if new != m.group(0):
            notes.append(f"order form {sku}: ${n:,}")
        return new
    html = re.sub(r'(<option value=")([a-z0-9-]+)(" data-price=")[^"]*(">)([^<]*)</option>', one, html)
    return html, notes


def main():
    stock = read_js(ROOT / "assets/js/shop-stock.js", "PQ_STOCK")
    prices = read_js(ROOT / "assets/js/shop-stock.js", "PQ_PRICES") or {}
    edits = read_js(ROOT / "assets/js/shop-stock.js", "PQ_EDITS") or {}
    listings = read_js(ROOT / "assets/js/shop-listings.js", "PQ_LISTINGS")
    if not isinstance(stock, dict) or not isinstance(listings, list):
        sys.exit("shop-stock.js or shop-listings.js is missing or unreadable; the page was not changed.")
    listings = [p for p in listings if isinstance(p, dict) and p.get("name") and p.get("img") and p.get("opts")]
    html = PAGE.read_text(encoding="utf-8")
    new, notes = sync(html, stock, listings, prices if isinstance(prices, dict) else {},
                      edits if isinstance(edits, dict) else {})
    new, more = order_form(new, prices if isinstance(prices, dict) else {})
    notes += more
    for n in notes:
        print(n)
    if new != html:
        for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', new, re.S):
            json.loads(m.group(1))  # never write broken markup
        PAGE.write_text(new, encoding="utf-8")
        print("updated drone-shop-atlanta.html")
    else:
        print("drone-shop-atlanta.html already matches the stock")


if __name__ == "__main__":
    main()
