"""Shared layout for the Build Tools diagrams: GitHub, CircleCI and Pantheon columns."""
from diagram_lib import LINE, TINT

WIDTH = 620
BAND = (250, 140)  # CircleCI column: x, width
CI = BAND[0] + BAND[1] / 2
SETTINGS = {"displayWidth": 720, "spacious": True}


def frame(d, h, left, right, lx=125, rx=491):
    """The CircleCI band and the three column headings; lx and rx center the outer headings over their content."""
    d.add(f'<rect x="{BAND[0]}" y="0" width="{BAND[1]}" height="{h}" fill="{TINT}"/>')
    d.label(lx, 32, left, anchor="middle", size=14)
    d.label(CI, 32, "CircleCI", anchor="middle", size=14)
    d.label(rx, 32, right, anchor="middle", size=14)


def ci_build(d, cy):
    """A CircleCI build: a gray cloud with two meshing gears."""
    d.cloud(CI, cy - 4, lambda: (
        d.gear(CI - 5, cy + 1, 9, 6.5, 8, turn=0.0358),
        d.gear(CI + 6.9, cy - 8.2, 6.5, 4.5, 6, turn=0.0828),
    ), stroke=LINE)


def site(d, x, cy):
    d.site(x, cy - 54 * 0.85 / 2, 0.85, stroke=LINE)
