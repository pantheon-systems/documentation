"""Guides > Build Tools > Configure: a Multidev commit syncs back to the PR branch on GitHub."""
from _build_tools import SETTINGS, WIDTH, ci_build, frame, site
from diagram_lib import Drawing

EXPORT = "buildToolsToGithub"
HEIGHT = 118
TITLE = "A commit on a Pantheon Multidev passes through CircleCI and is pushed to the pull request branch on GitHub"


def draw():
    # Every link is dotted, as in the original; only the two hops through CircleCI end in arrows.
    row = 80
    d = Drawing()
    frame(d, HEIGHT, "Pantheon", "GitHub", lx=110, rx=520)
    d.label(24, row + 4, "Multidev", size=12)
    d.flow(79, row, 99, head=False)
    site(d, 104, row)
    d.flow(170, row, 182, head=False)
    d.commit(191, row)
    d.flow(200, row, 270)
    ci_build(d, row)
    d.flow(366, row, 448)
    d.flow(454, row, 466, head=False)
    d.commit(475, row)
    d.flow(485, row, 497, head=False)
    d.commit(506, row)
    d.flow(516, row, 528, head=False)
    d.label(534, row + 4, "PR branch", size=12)
    return d
