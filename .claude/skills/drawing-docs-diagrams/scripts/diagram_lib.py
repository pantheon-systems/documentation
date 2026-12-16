"""Shapes and conversion for the docs site's line-art diagrams.

A drawing is a list of SVG element strings. Colors are PDS illustration
tokens, so the diagram follows the site theme once it is inline.
"""
import math
import re

FG = "var(--pds-color-foreground-default)"
LINE = "var(--pds-color-illustration-line)"
SHADE = "var(--pds-color-illustration-shade)"
SURF = "var(--pds-color-illustration-surface)"
BRAND = "var(--pds-color-brand-default)"
# Stays dark on the brand yellow in both themes.
ON_BRAND = "var(--pds-color-button-brand-foreground)"
# Halfway between shade and surface, for large background areas.
TINT = f"color-mix(in oklch, {SHADE}, {SURF})"

SW = 1
S = f'stroke-width="{SW}" stroke-linecap="round" stroke-linejoin="round"'

# Token -> name in the component's `colors` destructure (see shared.ts).
TOKENS = {
    FG: "foreground",
    LINE: "lineColor",
    SHADE: "shade",
    SURF: "surface",
    BRAND: "brand",
    ON_BRAND: "onBrand",
    TINT: "tint",
}


class Drawing:
    def __init__(self):
        self.out = []

    def add(self, s):
        self.out.append(s)

    def window(self, x, y, w, h, stroke=FG, content=True, dot=1.6, gap=10):
        """A browser window. With content, it shows a gray block and two text lines."""
        hb = max(10, h * 0.2)
        self.add(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{SURF}" stroke="{stroke}" {S}/>')
        self.add(f'<path d="M{x} {y+hb}H{x+w}" stroke="{stroke}" {S}/>')
        for i in range(3):
            self.add(f'<circle cx="{x+6+i*6}" cy="{y+hb/2}" r="{dot}" fill="{stroke}"/>')
        if content:
            pad = w * 0.12
            self.add(f'<rect x="{x+pad}" y="{y+hb+gap}" width="{w-2*pad}" height="{h*0.22}" fill="{SHADE}"/>')
            ly = y + hb + gap + h * 0.22 + 7
            for frac in (1, 0.6):
                if ly < y + h - 4:
                    self.add(f'<path d="M{x+pad} {ly}H{x+pad+(w-2*pad)*frac}" stroke="{stroke}" {S}/>')
                ly += 6

    def site(self, x, y, scale=1, stroke=FG):
        """The standard 72x54 site window, scaled as a whole. Strokes keep their width."""
        start = len(self.out)
        self.window(0, 0, 72, 54, stroke=stroke)
        parts = [p.replace("/>", ' vector-effect="non-scaling-stroke"/>') for p in self.out[start:]]
        del self.out[start:]
        self.add(f'<g transform="translate({x} {y}) scale({scale})">')
        self.out.extend(parts)
        self.add("</g>")

    def arrow(self, x1, y1, x2, y2):
        """A solid line at any angle, ending in a filled arrowhead."""
        a = math.atan2(y2 - y1, x2 - x1)
        ca, sa = math.cos(a), math.sin(a)
        bx, by = x2 - 8 * ca, y2 - 8 * sa
        self.add(f'<path d="M{x1} {y1}L{bx:.2f} {by:.2f}" stroke="{FG}" {S}/>')
        p1 = f"{bx - 4.5 * sa:.2f} {by + 4.5 * ca:.2f}"
        p2 = f"{bx + 4.5 * sa:.2f} {by - 4.5 * ca:.2f}"
        self.add(f'<path d="M{p1}L{x2} {y2}L{p2}Z" fill="{FG}" stroke="{FG}" {S}/>')

    def flow(self, x1, y, x2, head=True):
        """A horizontal dotted line, optionally ending in a filled arrowhead."""
        # The extra half pixel lets a dot land exactly on the end point.
        end = x2 - 11 if head else x2 + 0.5
        self.add(f'<path d="M{x1} {y}H{end}" stroke="{FG}" stroke-width="2" stroke-linecap="round" stroke-dasharray="0 6"/>')
        if head:
            self.add(f'<path d="M{x2-8} {y-4.5}L{x2} {y}L{x2-8} {y+4.5}Z" fill="{FG}" stroke="{FG}" {S}/>')

    def badge(self, cx, cy, r, glyph, solid=False):
        """A circled 'plus' or 'x'. Solid badges are black with a white glyph."""
        ink = SURF if solid else FG
        self.add(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{FG if solid else SURF}" stroke="{FG}" {S}/>')
        g = r * 0.5
        if glyph == "plus":
            d = f"M{cx} {cy-g}V{cy+g}M{cx-g} {cy}H{cx+g}"
        else:
            k = g * 0.8
            d = f"M{cx-k} {cy-k}L{cx+k} {cy+k}M{cx+k} {cy-k}L{cx-k} {cy+k}"
        self.add(f'<path d="{d}" stroke="{ink}" {S}/>')

    def label(self, x, y, text, anchor="start", size=14, color=FG):
        """Text in the site font; weight comes from the .pan-docs-diagram CSS."""
        self.add(f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" text-anchor="{anchor}">{text}</text>')

    def commit(self, cx, cy):
        """A Git commit: a small yellow dot."""
        self.add(f'<circle cx="{cx}" cy="{cy}" r="4.5" fill="{BRAND}" stroke="{FG}" {S}/>')

    def database(self, cx, top, rx, ry, h, tiers=3, lid=SHADE, stroke=LINE):
        bottom = top + h
        self.add(
            f'<path d="M{cx-rx} {top}V{bottom}A{rx} {ry} 0 0 0 {cx+rx} {bottom}V{top}" '
            f'fill="{SURF}" stroke="{stroke}" {S}/>'
        )
        for i in range(1, tiers):
            y = top + h * i / tiers
            self.add(f'<path d="M{cx-rx} {y}A{rx} {ry} 0 0 0 {cx+rx} {y}" stroke="{stroke}" {S}/>')
        self.add(f'<ellipse cx="{cx}" cy="{top}" rx="{rx}" ry="{ry}" fill="{lid}" stroke="{stroke}" {S}/>')

    def cloud(self, cx, cy, extra=lambda: None, stroke=LINE):
        """A cloud outline; `extra` draws what sits inside it."""
        # Union of lobes: stroke them all at double width, then cover the inner halves with fills.
        shapes = [
            ("circle", f'cx="{cx-18}" cy="{cy+6}" r="13"'),
            ("circle", f'cx="{cx+2}" cy="{cy-6}" r="18"'),
            ("circle", f'cx="{cx+20}" cy="{cy+5}" r="14"'),
            ("rect", f'x="{cx-18}" y="{cy+5}" width="38" height="14"'),
        ]
        for tag, a in shapes:
            self.add(f'<{tag} {a} fill="{SURF}" stroke="{stroke}" stroke-width="{2*SW}" stroke-linejoin="round"/>')
        for tag, a in shapes:
            self.add(f'<{tag} {a} fill="{SURF}"/>')
        extra()

    def gear(self, cx, cy, ro, ri, teeth=8, turn=0, color=FG):
        """A solid gear with a hole. `turn` rotates it (fraction of a full turn) so two gears mesh."""
        pts = []
        n = teeth * 4
        for i in range(n):
            a = 2 * math.pi * (i / n + turn) - math.pi / 2
            r = ro if (i % 4) in (1, 2) else ri
            pts.append(f"{cx + r * math.cos(a):.2f} {cy + r * math.sin(a):.2f}")
        self.add(
            f'<path d="{"M" + "L".join(pts) + "Z"}" fill="{color}" stroke="{color}" {S}/>'
            f'<circle cx="{cx}" cy="{cy}" r="{ri*0.4:.2f}" fill="{SURF}"/>'
        )

    def svg(self, width, height, title, shift_y=0):
        """A standalone SVG for previewing. shift_y moves everything up to trim empty space."""
        body = "\n".join(self.out)
        if shift_y:
            body = f'<g transform="translate(0 {-shift_y})">\n{body}\n</g>'
        return (
            f'<svg viewBox="0 0 {width} {height}" width="{width}" fill="none" '
            f'xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="t">'
            f"<title id=\"t\">{title}</title>\n{body}\n</svg>"
        )


def to_component(svg, export, width, height, settings=None):
    """Turn a preview SVG into the source of a diagram module for src/components/common/diagram/."""
    body = re.sub(r"^<svg[^>]*>|</svg>\s*$", "", svg.strip()).strip()
    body = re.sub(r"<title[^>]*>.*?</title>", "", body).strip()
    body = re.sub(r"\d+\.\d+", lambda m: f"{float(m[0]):.2f}".rstrip("0").rstrip("."), body)
    body = re.sub(r" ([a-z]+)-([a-z]+)=", lambda m: f" {m[1]}{m[2].capitalize()}=", body)
    body = body.replace(f' strokeWidth="{SW}" strokeLinecap="round" strokeLinejoin="round"', " {...line}")
    used = []
    for tok, name in TOKENS.items():
        if f'"{tok}"' in body:
            used.append(name)
            body = body.replace(f'"{tok}"', "{" + name + "}")
    jsx = "\n".join("      " + l for l in body.split("\n") if l.strip())
    names = ", ".join(("line: lineColor" if n == "lineColor" else n) for n in TOKENS.values() if n in used)
    extra = "".join(f"\n  {k}: {str(v).lower() if isinstance(v, bool) else v}," for k, v in (settings or {}).items())
    line_import = "line, " if "{...line}" in body else ""
    return f'''import React from "react";

import {{ colors, {line_import}type DiagramData }} from "./shared";

const {{ {names} }} = colors;

export const {export}: DiagramData = {{
  width: {width},
  height: {height},{extra}
  render: () => (
    <>
{jsx}
    </>
  ),
}};
'''
