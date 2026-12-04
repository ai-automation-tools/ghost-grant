<h1 align="center">🗺️ Roadmap</h1>

<p align="center">
  <em>From two single-tool repos to one NHI suite that new tools join as folders.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/now-phase_2:_rename_and_hosts-F59E0B?style=for-the-badge" alt="Now: Phase 2">
  <img src="https://img.shields.io/badge/stage-public_since_2026--11--03-2ea44f?style=for-the-badge" alt="Stage: public since 2026-11-03">
  <a href="../README.md"><img src="https://img.shields.io/badge/↩-README-6B7280?style=for-the-badge" alt="Back to README"></a>
</p>

---

Worked by hand: suite-wide work only. Each tool's roadmap is `tools/<tool>/docs/ROADMAP.md`, worked by
that tool's roadmap routine. **Every item above `## After public release` is a go-live gate** for the
suite. Ticking an item adds its line to the [changelog](CHANGELOG.md) and updates any doc it made
stale, in the same commit.

## 🧱 Phase 1: One repo (done 2026-12-04)

- [x] GhostGrant in `tools/ghost-grant/`, Scope Drift Trimmer imported with its history into `tools/scope-drift-trimmer/` — done 2026-12-04: `git subtree add`
- [x] npm workspaces, one lockfile; `npm run lint`, `npm test`, `npm run build` at the root run both tools — done 2026-12-04
- [x] One CI (Ubuntu and Windows) with each tool's extra checks; one Pages site serving `/ghost-grant/`, `/scope-drift-trimmer/` and an index — done 2026-12-04
- [x] Repo, demo and clone URLs in both tools point at `nhi-toolkit` — done 2026-12-04

## 🏷️ Phase 2: Rename and hosts

- [ ] Repo renamed `ghost-grant` → `nhi-toolkit`; `git remote -v` in the local clone shows the new name 🔒 Needs owner
- [ ] Pages custom domain is `nhi-toolkit-demo.ai-automation-tools.dev`; both demo paths answer 200 🔒 Needs owner
- [ ] `ghost-grant-site` renamed `nhi-toolkit-site`, CNAME `nhi-toolkit.ai-automation-tools.dev`; the homepage covers both tools 🔒 Needs owner
- [ ] One Cronsole catalog at `nhi-toolkit.ai-automation-tools.dev/registry/` with both tools' packs; `registry-drift.yml` checks only that host; Cronsole's gallery `EXTERNAL_SOURCES` lists it in place of the two old hosts
- [ ] Old hosts forward: `ghost-grant.`, `scope-drift-trimmer.`, `ghost-grant-demo.` and `scope-drift-trimmer-demo.ai-automation-tools.dev` each redirect to the matching suite page (`404.html` deep-link redirect per the app-homepage playbook)
- [ ] `scope-drift-trimmer` and `scope-drift-trimmer-site` archived, each README pointing here 🔒 Needs owner

## 🔗 Phase 3: Everything that named the old repos

- [ ] Routines: `fleet.json` rows, the two roadmap and two upstream jobs (repo, worktree, roadmap path `tools/<tool>/docs/ROADMAP.md`), `org-pr-sweep` targets and `holdPaths`, `Sync-Repos.ps1`, `surfaces.json`, `Get-RoadmapStatus.ps1`
- [ ] Landing page: one suite card in the Agent Security Suite group in place of two, `TOOLS`, `docs/LINKS.md`; the Pillar A line names every security tool
- [ ] Apex `index.html` tiles and `docs/LINKS.md`; `Shared-Hosting/favicons.md` and `Icons/nhi-toolkit.svg`
- [ ] org-docs: Agent Security Suite members table, app-homepage and cronsole-catalog playbook rows
- [ ] `agent-skills` `tool-skills.json` points the ghost-grant skill at `tools/ghost-grant/skills/`
- [ ] `Update-RepoInventory.ps1` rerun; REPOS.md lists `nhi-toolkit` and drops the archived pair

## 🚦 Public release

- [x] Public: the repo kept GhostGrant's public status (2026-11-03); Scope Drift Trimmer's code was public since 2026-11-24 — done 2026-12-04

## After public release

Nothing below blocks go-live.

### Growth

- [ ] The next NHI tool lands as `tools/<name>/`, not a new repo; the org pipeline's graduate stage knows to put Pillar A identity tools here
- [ ] One `nhi` command with a subcommand per tool, once a third tool makes two bin names a nuisance
