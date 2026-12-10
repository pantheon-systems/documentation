---
name: drawing-docs-diagrams
description: Use when adding, redrawing, or changing a diagram or illustration on the docs site, replacing a PNG/JPG diagram that looks wrong in dark mode, or editing anything in src/components/common/diagram. Keeps every diagram in the same theme-aware PDS line-art style.
---

# Drawing docs diagrams

## Overview

Diagrams are drawn in code, not exported as images. Each one is a Python drawing file in `drawings/`. `scripts/build.py` turns it into a module in `src/components/common/diagram/`, and pages place it with `<Diagram>`. The SVG is inline and colored with PDS illustration tokens, so it follows the light and dark themes.

Readers are docs visitors, often scanning, in either theme. A diagram should be understood at a glance and should not repeat what the surrounding text already says.

## Workflow

1. **Read the page.** Look at the original image and the text around it. Drop parts of the original that the text covers better (the WebOps pyramid lost its descriptions this way). Keep the original's structure, though: which links are dotted, which have arrows, the order of things.
2. **Write `drawings/<name>.py`.** The name is kebab-case with underscores in the file name (`multisite_risk.py` builds `multisite-risk`). It defines:
   - `EXPORT`: the camelCase export name.
   - `WIDTH`, `HEIGHT`: the drawing's own size.
   - `TITLE`: the description used for previews. The page's `alt` is what readers get.
   - `draw()`: returns a `Drawing`.
   - Optional `SETTINGS`: `{"displayWidth": 720, "spacious": True}`. `displayWidth` shows it at a different size from its drawing size. `spacious` adds one more step of space above and below.
   - Optional `SHIFT_Y`: moves everything up to trim empty space at the top.

   Files starting with `_` are shared helpers (`_build_tools.py`).
3. **Build and preview.**
   ```bash
   python3 -I .claude/skills/drawing-docs-diagrams/scripts/build.py <name> --preview "$TMPDIR/diagrams" --original <name>=path/to/old.png
   ```
   `preview.html` shows the drawing next to the original. Run it with no names to rebuild every diagram. Any change to the committed modules then means a shared helper changed.
4. **Register it** in `src/components/common/diagram/index.tsx`: an import and an entry in `diagrams`, both alphabetical.
5. **Place it** in the markdown in place of the image: `<Diagram name="<name>" alt="..." />`. Write alt text that says what the diagram shows, not "diagram of X".
6. **Check it on the page** in light and dark mode. Lint with `npx eslint src/components/common/diagram/`.
7. **Remove the old image** once nothing else uses it: `grep -rl <file> src --exclude-dir=images`.

## Style

| Element | Rule |
|---|---|
| Lines | 1px, round caps and joins. Never thicker, except brand rings (4px). |
| Black (`FG`) | What matters: arrows, dotted flows, gears, badges, code lines, connectors between objects, text |
| Gray (`LINE`) | Secondary parts: website windows, cloud and database outlines, short links between commits |
| Yellow (`BRAND`) | The shared or central thing: a ring around it, a database lid, Git commits |
| Fills | `SHADE` for gray blocks; `TINT` for big background bands; text on yellow uses `ON_BRAND` |
| Badges | Solid black circle with a white glyph (`badge(..., solid=True)`), sitting on the object |
| Arrows | Filled heads. `flow()` for dotted horizontal links, `arrow()` for solid lines at an angle |
| Dotted links | At least three dots; leave a few pixels between the dots and the objects they join |
| Labels | `label()`: 14 for headings, 12 for row labels. Weight comes from CSS (medium), never an attribute |
| Websites | `site()` scales the standard 72x54 window as a whole. Never squash a window to fit |
| Placement | Centered by default. Even spacing inside bands and frames, top and bottom |

## Helpers (`scripts/diagram_lib.py`)

| Call | Draws |
|---|---|
| `window(x, y, w, h, stroke, content)` | A browser window, optionally with a gray block and two text lines |
| `site(x, y, scale, stroke)` | The standard site window, scaled without distortion |
| `arrow(x1, y1, x2, y2)` / `flow(x1, y, x2, head)` | A solid angled arrow / a dotted horizontal link |
| `badge(cx, cy, r, "plus" or "x", solid)` | A circled glyph |
| `commit(cx, cy)` | A yellow Git commit dot |
| `cloud(cx, cy, extra, stroke)` / `gear(cx, cy, ro, ri, teeth, turn)` | A CircleCI-style build cloud / a solid gear; `turn` makes two gears mesh |
| `database(cx, top, rx, ry, h, lid)` | A tiered cylinder |
| `label(x, y, text, anchor, size, color)` | Text in the site font |
| `add(svg_string)` | Anything else, using `S` for the line style and the color constants |

A color without a constant needs both the constant and an entry in `TOKENS` in `diagram_lib.py`, plus an entry in `colors` in `shared.ts`.

## Common mistakes

| Mistake | Fix |
|---|---|
| Placing the SVG as an `<img>` or file | Theme tokens only apply inline; always go through `<Diagram>` |
| Hand-editing a generated `.tsx` | It's overwritten on the next build; change the drawing file |
| Black text on yellow | It turns white in dark mode; use `ON_BRAND` |
| Measuring text by eye | Get real widths in the browser with `getBBox()` on the `<text>` elements, then place what follows |
| A heading not centered over its column | Center each outer heading over the content below it (`frame(..., lx=, rx=)` in Build Tools) |
