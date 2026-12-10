"""Build docs diagrams from their drawing files.

    python3 .claude/skills/drawing-docs-diagrams/scripts/build.py [name ...] [--preview DIR] [--original name=path ...]

With no names, builds every drawing in ../drawings (files starting with "_" are shared helpers).
Each build writes src/components/common/diagram/<name>.tsx. With --preview, it also writes
<name>.svg and preview.html (drawings next to any --original images) into DIR.
"""
import argparse
import base64
import importlib.util
import sys
from pathlib import Path

sys.dont_write_bytecode = True

SCRIPTS = Path(__file__).resolve().parent
SKILL = SCRIPTS.parent
ROOT = SKILL.parents[2]
DRAWINGS = SKILL / "drawings"
OUT = ROOT / "src" / "components" / "common" / "diagram"

sys.path.insert(0, str(SCRIPTS))
sys.path.insert(0, str(DRAWINGS))
from diagram_lib import to_component  # noqa: E402

# Light-theme token values, so previews render outside the site.
PREVIEW_TOKENS = (
    "--pds-color-foreground-default:oklch(0 0 0);--pds-color-illustration-line:oklch(0.4748 0 0);"
    "--pds-color-illustration-shade:oklch(0.9105 0 0);--pds-color-illustration-surface:oklch(1 0 0);"
    "--pds-color-brand-default:oklch(0.8622 0.1681 88.31);--pds-color-button-brand-foreground:oklch(0 0 0)"
)


def load(name):
    path = DRAWINGS / f"{name.replace('-', '_')}.py"
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def build(name):
    m = load(name)
    svg = m.draw().svg(m.WIDTH, m.HEIGHT, m.TITLE, getattr(m, "SHIFT_Y", 0))
    source = to_component(svg, m.EXPORT, m.WIDTH, m.HEIGHT, getattr(m, "SETTINGS", None))
    (OUT / f"{name}.tsx").write_text(source)
    return m, svg


def preview_page(entries):
    sections = []
    for name, svg, original in entries:
        figures = f"<figure><figcaption>New</figcaption><div>{svg}</div></figure>"
        if original:
            data = base64.b64encode(Path(original).read_bytes()).decode()
            figures = (
                f'<figure><figcaption>Original</figcaption><div><img alt="" src="data:image/png;base64,{data}"></div></figure>'
                + figures
            )
        sections.append(f"<h2>{name}</h2><div class=\"grid\">{figures}</div>")
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Diagram preview</title>
<style>
body{{margin:0;font:15px/1.5 Inter,system-ui,sans-serif;background:#f4f3f0;color:#1d1c21;{PREVIEW_TOKENS}}}
main{{max-width:1240px;margin:0 auto;padding:32px 20px}}
h2{{font-size:18px;margin:32px 0 12px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px}}
figure{{margin:0;border-radius:8px;padding:28px;background:#fff;border:1px solid #e4e1db;display:flex;flex-direction:column}}
figcaption{{font-size:13px;font-weight:600;margin-bottom:14px;opacity:.75}}
figure>div{{flex:1;display:flex;align-items:center;justify-content:center}}
svg,img{{display:block;width:100%;height:auto;max-width:720px}}
figure svg{{font-family:Inter,system-ui,sans-serif;font-weight:500}}
</style></head><body><main>{"".join(sections)}</main></body></html>"""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("names", nargs="*")
    parser.add_argument("--preview")
    parser.add_argument("--original", action="append", default=[], help="name=path to a PNG to show beside the drawing")
    args = parser.parse_args()
    names = args.names or sorted(p.stem.replace("_", "-") for p in DRAWINGS.glob("*.py") if not p.stem.startswith("_"))
    originals = dict(o.split("=", 1) for o in args.original)
    entries = []
    for name in names:
        _, svg = build(name)
        print(f"wrote {OUT.relative_to(ROOT)}/{name}.tsx")
        entries.append((name, svg, originals.get(name)))
    if args.preview:
        out = Path(args.preview)
        out.mkdir(parents=True, exist_ok=True)
        for name, svg, _ in entries:
            (out / f"{name}.svg").write_text(svg)
        (out / "preview.html").write_text(preview_page(entries))
        print(f"preview: {out / 'preview.html'}")


if __name__ == "__main__":
    main()
