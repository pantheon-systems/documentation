"""Guides > WordPress Multisite: every site shares one codebase and one database."""
from diagram_lib import BRAND, FG, LINE, S, Drawing

EXPORT = "multisiteRisk"
WIDTH, HEIGHT = 600, 380
TITLE = "Several websites share one codebase and one database, so a fault in either affects every site"


def draw():
    d = Drawing()
    # Three sites, each with a risk badge, sharing one codebase.
    sites = [(150, "Website 1"), (300, "Website 2"), (450, "Website n")]
    sw, sh, sy = 104, 76, 34
    for cx, name in sites:
        d.label(cx, sy - 12, name, anchor="middle")
        d.window(cx - sw / 2, sy, sw, sh, stroke=LINE)

    # Elbow connectors down to the codebase.
    bus = 140
    for cx, _ in sites:
        d.add(f'<path d="M{cx} {sy+sh}V{bus}" stroke="{FG}" {S}/>')
    d.add(f'<path d="M{sites[0][0]} {bus}H{sites[-1][0]}" stroke="{FG}" {S}/>')

    # Monolithic codebase: lines of code in a brand ring drawn tight around them.
    ccx, ccy, cr = 300, 212, 31
    d.add(f'<path d="M300 {bus}V{ccy-cr}" stroke="{FG}" {S}/>')
    d.add(f'<circle cx="{ccx}" cy="{ccy}" r="{cr}" fill="none" stroke="{BRAND}" stroke-width="4"/>')
    # Indented like a real file; some lines hold two tokens. The block is centered in the ring.
    code = [(0, [14, 22]), (12, [30]), (12, [12, 24]), (24, [26]), (12, [18]), (0, [10, 26])]
    k, gap, step = 0.72, 6, 10
    width = max(ind + sum(p) + gap * (len(p) - 1) for ind, p in code) * k
    height = (len(code) - 1) * step * k
    x0, y0 = ccx - width / 2, ccy - height / 2
    for i, (indent, parts) in enumerate(code):
        y = y0 + i * step * k
        x = x0 + indent * k
        for ln in parts:
            d.add(f'<path d="M{x:.2f} {y:.2f}H{x + ln * k:.2f}" stroke="{FG}" {S}/>')
            x += (ln + gap) * k
    d.label(ccx + cr + 20, ccy - 4, "Monolithic")
    d.label(ccx + cr + 20, ccy + 14, "codebase")

    # Shared database.
    dtop = 304
    d.add(f'<path d="M300 {ccy+cr}V{dtop-10}" stroke="{FG}" {S}/>')
    d.database(300, dtop, 34, 10, 48, lid=BRAND)
    d.label(ccx + cr + 20, dtop + 18, "Shared")
    d.label(ccx + cr + 20, dtop + 36, "database")

    # Risk badges sit over the middle of each site.
    for cx, _ in sites:
        d.badge(cx, sy + 15.2 + (sh - 15.2) / 2, 18, "x", solid=True)
    return d
