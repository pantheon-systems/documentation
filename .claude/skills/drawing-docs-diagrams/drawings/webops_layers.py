"""Certification study guide, chapter 2: the WebOps layers pyramid.

The page explains each layer right after the image, so the drawing is the pyramid alone.
"""
from diagram_lib import BRAND, FG, ON_BRAND, SHADE, SURF, Drawing

EXPORT = "webopsLayers"
WIDTH, HEIGHT = 350, 290
SETTINGS = {"displayWidth": 400, "spacious": True}
TITLE = "The Pantheon WebOps layers as a pyramid: Credibility at the base, Productivity in the middle, and Impact at the top"

HALF, TOP, BASE, GAP, PAD = 165, 10, 280, 6, 10
AX = PAD + HALF


def edge(y):
    """Left edge of the pyramid at height y."""
    return AX - HALF * (y - TOP) / (BASE - TOP)


def draw():
    d = Drawing()
    band = (BASE - TOP - 2 * GAP) / 3
    tiers = [("Impact", BRAND, ON_BRAND), ("Productivity", SHADE, FG), ("Credibility", FG, SURF)]
    for i, (name, fill, ink) in enumerate(tiers):
        y0 = TOP + i * (band + GAP)
        y1 = y0 + band
        x0, x1 = edge(y0), edge(y1)
        d.add(f'<path d="M{x0:.2f} {y0:.2f}L{2*AX-x0:.2f} {y0:.2f}L{2*AX-x1:.2f} {y1:.2f}L{x1:.2f} {y1:.2f}Z" fill="{fill}"/>')
        # The top tier is a triangle, so its label sits lower to look centered.
        ly = y0 + band * (0.68 if i == 0 else 0.5) + 6
        d.label(AX, round(ly, 2), name, anchor="middle", size=16, color=ink)
    return d
