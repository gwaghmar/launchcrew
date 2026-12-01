# launchcrew design

Name: launchcrew (chosen 2026-11-30). Repo will be renamed to `gwaghmar/launchcrew` before the push (GitHub then redirects the old URL).

## Who it is for

Anyone who wants to build an AI app with a coding agent: a personal project, a small business, or an enterprise team. They describe the idea in one command. The skill picks the lane, then builds and deploys the app with an agent, good UX and the controls that lane needs.

## The flow

One skill: `launchcrew`. The user types `/launchcrew <what I want>`. A lean `SKILL.md` routes. Each step is a file in `skills/launchcrew/steps/` that is read only when that step runs. Each step writes one file in `.crew/`. Templates live in `skills/launchcrew/templates/`.

### Lanes

First question, only one: personal, small business, or enterprise.

| Lane | Steps |
|---|---|
| Personal | idea, build, ui, deploy (Vercel) |
| Small business | idea, connect (named systems only), build, ui, deploy |
| Enterprise | discover, idea, connect, prototype, gate, build, ui, evals and audit, launch check, deploy |

At the end of every lane, `improve` is offered once.

### Steps

| Step file | What it does | Writes |
|---|---|---|
| `discover.md` | Read-only access scan. Asks before each channel. | `.crew/discovery.md` |
| `idea.md` | Q&A that pushes back: user, pain, data, systems, success metric. | `.crew/idea.md` |
| `connect.md` | Picks how to reach each system, IT approver, identity provider, allowlisting. | `.crew/connect.md` |
| `prototype.md` | Small read-only MCP server, then the decision gate. | `.crew/prototype.md`, `.crew/decision.md` |
| `build.md` | Next.js + TypeScript + shadcn/ui + AI SDK, agent loop, spend caps, audit log; SSO and roles for enterprise. | code + `.crew/build.md` |
| `ui.md` | Chat UI with shadcn/ui AI Elements, theme tokens, layout rules, screenshots at three sizes. | code + `.crew/ui.md` |
| `deploy.md` | Vercel, or Docker to AWS, GCP, Azure, or Databricks Apps. Gate first, then smoke test. | `.crew/deploy.md` |
| `improve.md` | Self-improvement loop for the app, the UI and the skill. | `.crew/improve.md`, `.crew/lessons.md` |

Evals, audit, fix loop and launch check call the `ai-agent-playbook` skill and write `.crew/<step>.md`.

### Gates

The skill runs on its own and stops only here:

1. Permission before each discovery channel, any login, any outside account, and any email use.
2. After the prototype: test with users first, or build the full app.
3. Before installing packages, deploying, spending money, or writing outside the project.
4. In the UI step: two mockups built from real references (Pixlpin, plus the user's own picks); the user picks a direction.

### Improve loop

Three targets (app, UI, the skill itself). Each round: measure, pick the single top problem, change one thing, re-test, keep or revert, log. Stop at the user's round limit (default 3), when a round helps nothing, and never loop on spending. Lessons go to `.crew/lessons.md`. Edits to launchcrew step files are shown as a diff and applied only after a yes.

## Step 1: discovery (read-only)

Asks once per channel. Each check reads only; it writes only `.crew/discovery.md`, changes nothing, and no secrets are written to disk.

- **CLI** (ask first): `aws sts get-caller-identity`, `gcloud auth list`, `az account show`, `databricks current-user me`, `gh auth status`, `vercel whoami`, `snowsql` / `psql` presence.
- **Browser** (ask first): open the company SSO portal (Okta or Entra My Apps) to list the apps the user can sign in to. Look only.
- **MCP**: list the MCP servers already connected and what tools they expose.
- **Email domain and Outlook** (ask first): read the company domain, and from classic Outlook only the sender domains of system notifications (SAP, NetSuite, Workday, ServiceNow) to guess which systems the company runs. No message bodies are stored.

Output: a table of clouds, data platforms, business systems and identity provider, each marked "access confirmed", "probably exists", "not found" or "not checked".

## Step 3: connection guide

Order of preference, easiest and safest first:

1. An official MCP server for the system, if one exists and IT allows it.
2. REST or OData API with a service account or OAuth client credentials, scoped read-only.
3. The data warehouse copy (Databricks, Snowflake, BigQuery) through a SQL warehouse with a service principal.
4. Scheduled file export, as a last resort.

Each system card covers: auth method, who in IT approves it, identity provider setup (Okta or Entra app registration), IP allowlisting for the app's outbound address, secret storage, and rate limits.

## Stack (build step)

| | TypeScript (built) | Python (planned) |
|---|---|---|
| App | Next.js + shadcn/ui, AI Elements for the chat UI | FastAPI + React (Vite) + shadcn/ui |
| Models | Vercel AI SDK, any provider; small model for classify and extract, stronger model for reasoning, set by one env var each | LiteLLM, any provider |
| SSO + roles | Auth.js with OIDC (Okta, Entra, Google) | Authlib OIDC |
| Audit log | Postgres table, one row per tool call | same |
| Spend caps | provider, per user, per run | same |
| Evals in CI | GitHub Actions | same |

Deploy targets: Vercel, Docker on AWS (App Runner or ECS), GCP Cloud Run, Azure Container Apps, and Databricks Apps.

## Borrowed from gstack (MIT)

One file per step, steps that hand off files, a See-it-work README, and a multi-agent install (`install.sh --host claude|codex|cursor|gemini` plus a short AGENTS.md digest). Credit goes in NOTICE.md; no text is copied.

## Phases

1. **One skill with step files** (this release). The TypeScript lane is written as instructions, with no starter repo.
2. **Python lane** (FastAPI + React), planned.
3. **Starter repos**, if instructions prove too loose.
4. **Launch.** README demo, honest eval numbers, multi-agent install, rename.

Each phase gets reviewed before the next one starts.

## Open questions

- Whether reading classic Outlook should use computer use or an Outlook MCP server.
- Whether the starters live in this repo or in separate template repos.
