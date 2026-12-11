"""Guides > Build Tools > Configure: the PR branch builds again and deploys to its Multidev."""
from _build_tools import SETTINGS, WIDTH, ci_build, frame, site
from diagram_lib import Drawing

EXPORT = "buildToolsToMultidev"
HEIGHT = 118
TITLE = "The pull request branch on GitHub builds in CircleCI and deploys to its Pantheon Multidev"


def draw():
    # Every link is dotted, as in the original; only the hop into CircleCI ends in an arrow.
    row = 80
    d = Drawing()
    frame(d, HEIGHT, "GitHub", "Pantheon", lx=84, rx=511)
    d.label(24, row + 4, "PR branch", size=12)
    d.flow(88, row, 100, head=False)
    d.commit(109, row)
    d.flow(119, row, 131, head=False)
    d.commit(140, row)
    d.flow(150, row, 270)
    ci_build(d, row)
    d.flow(366, row, 424, head=False)
    d.commit(433, row)
    d.flow(443, row, 455, head=False)
    site(d, 460, row)
    d.flow(526, row, 538, head=False)
    d.label(544, row + 4, "Multidev", size=12)
    return d
