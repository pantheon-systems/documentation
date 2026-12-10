"""Guides > Upstream: one custom upstream sends updates to many sites."""
from diagram_lib import BRAND, FG, LINE, S, Drawing

EXPORT = "upstreamUpdates"
WIDTH, HEIGHT = 600, 298
SHIFT_Y = 60
TITLE = "One upstream sends updates to many sites"


def draw():
    d = Drawing()
    # A site-sized code window in the brand ring, high enough that the arrows fan out gently.
    cx, cy, r = 300, 119, 53
    d.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{BRAND}" stroke-width="4"/>')
    d.window(cx - 36, cy - 27, 72, 54, content=False)
    by = cy + 5
    d.add(f'<path d="M{cx-9} {by-6}L{cx-15} {by}L{cx-9} {by+6}" stroke="{FG}" {S}/>')
    d.add(f'<path d="M{cx+3} {by-8}L{cx-3} {by+8}" stroke="{FG}" {S}/>')
    d.add(f'<path d="M{cx+9} {by-6}L{cx+15} {by}L{cx+9} {by+6}" stroke="{FG}" {S}/>')
    d.badge(cx + 32, cy - 22, 11, "plus", solid=True)

    # First row of sites, each fed by an arrow from the upstream.
    for x in [100, 200, 300, 400, 500]:
        d.window(x - 36, 234, 72, 54, stroke=LINE)
        d.arrow(cx, cy + r + 2, x, 228)

    # A second row of the same sites suggests many more.
    for x in [50 + i * 100 for i in range(6)]:
        d.window(x - 36, 302, 72, 54, stroke=LINE)
    return d
