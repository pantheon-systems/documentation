"""Guides > Build Tools > PR workflow: master deploys to Dev, a PR branch deploys to a Multidev."""
from _build_tools import SETTINGS, WIDTH, ci_build, frame, site
from diagram_lib import LINE, S, Drawing

EXPORT = "buildToolsPrWorkflow"
HEIGHT = 183
TITLE = "Commits to master build in CircleCI and deploy to Dev; pull request branches build and deploy to a Multidev"


def draw():
    d = Drawing()
    frame(d, HEIGHT, "GitHub", "Pantheon")
    pr, master = 80, 145
    for x in (20, 40, 60):
        d.commit(x, master)
    d.add(f'<path d="M24.5 {master}H35.5M44.5 {master}H55.5" stroke="{LINE}" {S}/>')
    d.add(f'<path d="M64.5 {master}Q76 {master} 76 {master-12}V{pr+12}Q76 {pr} 83.5 {pr}" stroke="{LINE}" {S}/>')
    d.commit(88, pr)
    d.add(f'<path d="M92.5 {pr}H103.5" stroke="{LINE}" {S}/>')
    d.commit(108, pr)
    d.flow(118, pr, 146)
    d.flow(80, master, 146)
    for y, name in ((pr, "PR branch"), (master, "Master")):
        d.label(154, y + 4, name, size=12)
        d.flow({pr: 221, master: 202}[y], y, 278)  # just past each label
        ci_build(d, y)
        d.flow(362, y, 420)
        d.label(430, y + 4, {pr: "Multidev", master: "Dev"}[y], size=12)
        site(d, 492, y)
    return d
