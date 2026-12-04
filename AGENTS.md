# AGENTS.md

Standing orders for any agent working in this repo: a person's session, a tool's roadmap
routine, or the org PR sweep.

## What this repo is

The NHI Toolkit: the org's non-human-identity tools in one repo, one folder each under
`tools/`. It was `ghost-grant` until 2026-12; Scope Drift Trimmer was folded in with its history.

| Tool | Folder | Its own orders |
|:---|:---|:---|
| Scope Drift Trimmer | `tools/scope-drift-trimmer/` | [`AGENTS.md`](tools/scope-drift-trimmer/AGENTS.md) |
| GhostGrant | `tools/ghost-grant/` | [`AGENTS.md`](tools/ghost-grant/AGENTS.md) |

## Rules

- **Work inside one tool at a time**, and follow that tool's `AGENTS.md`. Its "repo root" means its
  folder, except for the commands below. Its `docs/ROADMAP.md` and `docs/CHANGELOG.md` are that
  tool's; the root [`docs/ROADMAP.md`](docs/ROADMAP.md) holds only suite-wide work.
- **Install and verify from the root.** `npm install`, `npm run lint`, `npm test` and
  `npm run build` run every tool (npm workspaces, one root `package-lock.json`). All three pass
  before a PR opens. To run one tool: `npm test -w tools/<tool>`.
- **No dependency or code shared between tools** until a second tool needs the same thing. Then
  it goes in a workspace of its own, not a copy.
- **Workflows live only at the root** (`.github/workflows/`). A tool's step names start with the
  tool's folder name.
- **A new tool is a folder here, not a new repo.** The root README's *Adding a tool* says what it needs.
- **Never push to `main`.** Branch, open a PR, let CI pass.
