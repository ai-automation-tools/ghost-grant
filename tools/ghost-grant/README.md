<a id="readme-top"></a>

<h1 align="center">👻 GhostGrant</h1>

<p align="center">
  <em>You retired the AI agent. GhostGrant checks that its GitHub, AWS and Slack credentials<br>actually stopped working, then checks again at 24 hours, 7 days, 30 days and 90 days.</em>
</p>

<p align="center">
  <a href="docs/README.md"><strong>Explore the docs »</strong></a>
</p>

<p align="center">
  <a href="https://nhi-toolkit-demo.ai-automation-tools.dev/ghost-grant/">View Demo</a>
  ·
  <a href="docs/ROADMAP.md">Roadmap</a>
  ·
  <a href="https://github.com/ai-automation-tools/nhi-toolkit/issues">Report Bug</a>
  ·
  <a href="https://github.com/ai-automation-tools/nhi-toolkit/issues">Request Feature</a>
</p>

<p align="center">
  <a href="https://nhi-toolkit-demo.ai-automation-tools.dev/ghost-grant/"><img src="https://img.shields.io/badge/live_demo-ghost--grant--demo.ai--automation--tools.dev-2ea44f?style=for-the-badge&logo=github&logoColor=white" alt="Live demo at nhi-toolkit-demo.ai-automation-tools.dev/ghost-grant/"></a>
  <img src="https://img.shields.io/badge/status-MVP_Prototype-F59E0B?style=for-the-badge" alt="Status: MVP prototype">
  <a href="docs/ROADMAP.md"><img src="https://img.shields.io/badge/plan-ROADMAP-8B5CF6?style=for-the-badge" alt="Roadmap"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f?style=for-the-badge" alt="License: MIT"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Node.js-22.18+-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js 22.18+">
  <img src="https://img.shields.io/badge/providers-GitHub_·_Slack_·_AWS_·_Okta_·_Google-6B7280?style=flat-square" alt="Providers: GitHub, Slack, AWS, Okta, Google Workspace">
</p>

---

> [!WARNING]
> **GitHub and Slack are wired up so far.** `check --live` asks GitHub and Slack; AWS,
> Okta and Google Workspace answer `unknown` until their adapters land.
> See the [roadmap](docs/ROADMAP.md).

## 💡 What it's for

When a team shuts down an AI agent, somebody clicks revoke on its tokens and keys and
moves on. Nobody goes back to see whether the GitHub token still answers, whether the AWS
key got cached into some other job, or whether the Slack bot quietly came back after a
reinstall. GhostGrant does the going back.

You write a YAML manifest naming the credentials the agent held: type and identifier, never
the secret itself. GhostGrant asks each provider's own introspection endpoint whether each
one is dead, records the answer, and asks again at 24h, 7d, 30d and 90d. If a credential
flips from dead to alive between checks, it raises an alert. At the end you get a dated
report saying what was checked and what happened.

It is a local CLI. There's no GhostGrant server, no account, and no telemetry.

## 📊 Features

| Feature | Status |
|:---|:---|
| **`ghostgrant decommission <manifest>`** | ✅ Records a decommission entry with a timestamp and the manifest's checksum. [Manifest format](docs/manifest.md) |
| **`ghostgrant check --mock`** | ✅ Runs every check that's due against canned responses and prints alive/dead |
| **`ghostgrant check --live`** | ✅ GitHub: asks `GET /user` with each token you pipe in. 200 is alive, 401 is dead, a timeout, 5xx or rate limit is unknown. [Live checks](#-live-checks) |
| **Slack adapter** | ✅ `check --live` asks Slack's `auth.test`. `ok: true` is alive; `invalid_auth`, `token_revoked`, `token_expired` or `account_inactive` is dead; any other error, a 429, 5xx or timeout is unknown. |
| **Re-check windows and flip alerts** | ✅ Each `check` runs the window that's due (at decommission, then 24h, 7d, 30d, 90d) and skips records with nothing due. Dead-to-alive prints an `ALERT` and goes to `alerts.log`. |
| **`ghostgrant report <agent>`** | ✅ A dated plain-text report of every check for one agent and what it found, or the same data with `--json`. [Reports](#-reports) |
| **Agent Security Suite inventories** | ✅ `ghostgrant import <inventory.json>` records every retired identity in the suite's shared format; `ghostgrant export --format inventory` writes the checks back as `lastVerifiedDeadAt` and `critical` findings. Both validate against the vendored schema. [Inventory format](docs/inventory.md) |
| **AWS IAM, Okta, Google Workspace** | Slices 5 to 7 |
| **Static demo dashboard** | ✅ `site/` renders a bundled report for a fictional agent (GitHub credentials, every window, one flip) with the CLI's own `Report` type. `npm run build` writes it to `_site/site/`, and the Pages workflow publishes it to [nhi-toolkit-demo.ai-automation-tools.dev/ghost-grant/](https://nhi-toolkit-demo.ai-automation-tools.dev/ghost-grant/) on every push to `main`. The page links the same sample as a downloadable inventory |

## 🚫 What it won't do

These are out of scope on purpose, so please don't open an issue asking for them. The
[spec](docs/product/spec.md#explicitly-out-of-scope-wont-this-version) says why.

- **Revoke or rotate anything.** GhostGrant only asks read-only introspection endpoints. It
  never holds a credential that can change anything at a provider.
- **Sign or "attest" its reports.** A report says what was checked and what each provider
  answered. It isn't audit-grade or compliance evidence.
- **Run as a hosted service.** No server, no dashboard, no account, no billing. The demo
  page is static.
- **Support providers beyond the five.** GitHub, Slack, AWS IAM, Okta and Google Workspace,
  and nothing else this version.

## 🤝 Responsible use

- **Check only what's yours.** Point GhostGrant at agents you retired, using credentials you
  are authorised to test. Asking a provider whether someone else's token works isn't what
  it's for.
- **`--live` sends each token once, to its own provider, and stores nothing.** A token you
  pipe in goes to the one provider whose credential it matches, for that run only. It never
  reaches a record, a report, a log line or an error message.
- **Tokens never go in a manifest.** A manifest names each credential by provider, type, a
  visible prefix and a salted hash. `decommission` refuses anything that looks like a raw
  token, without echoing it. [Manifest format](docs/manifest.md)
- **A report isn't compliance evidence.** It says what was checked and what each provider
  answered, on the dates it ran. It isn't signed, attested or audit-grade.

## 🚀 Quick start

```bash
# 1. Clone the suite and install (Node 22.18 or newer); GhostGrant lives in tools/ghost-grant
git clone https://github.com/ai-automation-tools/nhi-toolkit.git
cd nhi-toolkit && npm install && cd tools/ghost-grant

# 2. Build the CLI into dist/ and the demo page into _site/site/
npm run build

# 3. Record the example manifest (format: docs/manifest.md) and check it in mock mode
node dist/cli.js decommission examples/manifest.yaml
node dist/cli.js check --mock
node dist/cli.js report billing-bot --mock

# 4. Tests and lint
npm test && npm run lint
```

`node dist/cli.js --help` lists every command and flag, and `--version` prints the version.
Records live under `$GHOSTGRANT_HOME` (default `~/.ghostgrant`); point it somewhere else to
try things without touching your real records.

## 🔑 Live checks

`check --live` needs the tokens themselves, which the manifest never holds. Pipe them in on
stdin, one per line. Each token goes to the credential whose `prefix` it starts with, is
sent to that provider once, and is dropped when the run ends. Nothing prints or stores it.

```bash
printenv OLD_AGENT_GH_TOKEN OLD_AGENT_SLACK_TOKEN | node dist/cli.js check --live
```

A credential with no matching token, or more than one, reports `unknown` and nobody is
called. So does every provider that doesn't have an adapter yet. `unknown` never counts as
dead.

## ⏱️ Re-checks and alerts

Each credential gets checked at decommission, then 24 hours, 7 days, 30 days and 90 days
after it. Run `ghostgrant check` as often as you like, by hand or from cron: it only asks
about the window that's due and says when the next one is. If you miss a window, the next
run checks the latest one that's due instead. An `unknown` answer doesn't settle a window,
so the next run asks again.

A credential whose last definite answer was dead and now answers alive prints an `ALERT`
line and adds one JSON line to `$GHOSTGRANT_HOME/alerts.log`. Mock and live answers are kept
apart, so a canned answer never counts as a real check.

`ghostgrant check` exits so a scheduler can act on it:

| Exit code | Meaning |
|---|---|
| `0` | No new alert: everything due was checked, or nothing was due |
| `1` | Error, such as a missing `--mock`/`--live` flag |
| `2` | This run wrote at least one new `ALERT` |

A credential that stays alive after its flip alerts once, so the next run is back to `0`.
Any non-zero exit is worth a notification: `2` is a flip, `1` means the check didn't run.

### Schedule it with Cronsole

Both schedules are templates in the [Cronsole](https://cronsole.ai-automation-tools.dev/)
gallery. Each runs the built CLI in your clone through `bash`, with `GHOSTGRANT_HOME` set to
the folder you decommissioned into.

| Template | Runs | When |
|:---|:---|:---|
| [**Daily Credential Re-check**](https://cronsole.ai-automation-tools.dev/#/t/ghost-grant-recheck) | `printenv <token variables> \| ghostgrant check --live`: the tokens come from environment variables you name (task secrets in Cronsole) and are piped on stdin, never written down. The run fails with `2` on a new `ALERT` and `1` when the check didn't run. | daily |
| [**Weekly Report**](https://cronsole.ai-automation-tools.dev/#/t/ghost-grant-report) | `ghostgrant report <agent> --json > <file>`, from the local records only: no provider call, no token. | weekly |

[Both as a pack](https://cronsole.ai-automation-tools.dev/#/collection/ghost-grant). The catalog
is built by `node scripts/build-registry.ts` into [`registry/`](registry/) and published to
`https://nhi-toolkit.ai-automation-tools.dev/registry/`, merged with the suite's other catalogs, where the gallery reads it. Until the
first publish, the gallery links don't open the templates yet.

## 📄 Reports

`ghostgrant report <agent>` prints every live check for one agent: each credential, each
window, when it was asked and what came back, with any dead-to-alive flip marked. Add
`--mock` to report the mock checks instead (the two are never mixed), and `--json` for the
same data as JSON. The JSON shape is the `Report` type in [`src/report.ts`](src/report.ts).

The last line says what the checks add up to:

| Verdict | Meaning |
|:---|:---|
| `clean` | Every credential answered dead at every window checked, through 90d |
| `dead-so-far` | Every answer so far is dead; the line says when the next check is due |
| `unknown` | A credential has no alive or dead answer for a window that was checked |
| `alive` | A credential's latest answer is alive |
| `flipped` | A credential went from dead back to alive |
| `not-checked` | No checks of that kind yet |

`unknown` never counts as dead, so it keeps a report from being `clean`. The report says
what was checked and what each provider answered, nothing more: it isn't signed, and it
isn't compliance evidence.

## 🧩 Suite inventories

Other Agent Security Suite tools write the same
[agent inventory format](https://ai-automation-tools.dev/schemas/agent-inventory/v0.1.json),
so a retired agent one of them found can be checked here without writing a manifest:

```bash
node dist/cli.js import inventory.json                          # records each retired identity
node dist/cli.js check --mock
node dist/cli.js export --format inventory --mock > checked.json
```

Imported credentials pair with stdin tokens by fingerprint in `check --live`. The export
carries each credential's last dead answer as `lastVerifiedDeadAt`, and a critical
`ghost-grant/credential-still-live` finding for any that still answers alive. Details in
[docs/inventory.md](docs/inventory.md).

## 🗂️ What's in here

| Folder | What's inside |
|:---|:---|
| [**📚 docs/**](docs/README.md) | The roadmap, the changelog, and the product spec and build plan. |
| [**🧰 src/**](src/README.md) | The CLI source. |
| [**📝 examples/**](examples/manifest.yaml) | A sample manifest for a fictional agent, used in the quick start. |
| [**🧩 schemas/**](schemas/agent-inventory.schema.json) | The Agent Security Suite inventory schema v0.1, vendored unedited. Import and export validate against it. |
| [**🖥️ site/**](site/app.ts) | The static demo page: a bundled report for a fictional agent, rendered with the `Report` type from `src/`. |
| [**⏱️ registry/**](registry/index.json) | The Cronsole template catalog, written by `node scripts/build-registry.ts` (`--check` fails when it's stale). Don't edit it by hand. |
| [**🤖 skills/**](skills/ghost-grant/SKILL.md) | An agent skill that teaches Claude Code, Codex and other coding agents to install and run GhostGrant and read its output. Copy `skills/ghost-grant/` into your agent's skills folder. |
| [**🧪 tests/**](tests/cli.test.ts) | Tests for `node --test`, run straight from TypeScript. |
| [**🔒 SECURITY.md**](SECURITY.md) | How to report a vulnerability, and why every token-shaped fixture here is fake. |
| [**⚙️ .github/workflows/**](../../.github/workflows/ci.yml) | CI: `npm ci`, lint, test and build on every push to `main` and every PR. `pages.yml` deploys the demo page on every push to `main`. `publish-registry.yml` mirrors `registry/` into the homepage repo when it changes on `main`, and `registry-drift.yml` checks the hosted copy daily. |
| [**🤖 AGENTS.md**](AGENTS.md) | Standing orders for the agent that works the roadmap each week. Claude Code reads it directly too. |

## 🔗 Related repositories

| Repo | How it relates |
|:---|:---|
| [**ai-automation-tools**](https://github.com/ai-automation-tools) | The org this lives in. Its other tools are listed on the profile page. |
| [**CloakScan**](https://github.com/ai-automation-tools/cloakscan) | Another agent-security tool in the org. GhostGrant checks that a retired agent's credentials stopped working; CloakScan checks the pages a live agent reads for hidden instructions. |
| [**AI Security Command Center**](https://github.com/ai-automation-tools/ai-security-command-center) | The suite's enforcing tool: a Claude Code hook that asks Cedar policy before each tool call. `ascc inventory --import` reads GhostGrant's inventory export, so the retired identities you check here show up in its inventory. See [Inventory format](docs/inventory.md#use-it-with-ascc). |

---

<p align="center">
  Built with <a href="https://www.typescriptlang.org/">TypeScript</a> on <a href="https://nodejs.org/">Node.js</a> · <a href="docs/README.md">Docs</a> · <a href="../../LICENSE">MIT License</a>
</p>

<p align="right">(<a href="#readme-top">back to top</a>)</p>
