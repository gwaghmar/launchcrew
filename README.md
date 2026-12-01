# launchcrew

Build an enterprise AI app end to end with your coding agent, from access check to deploy.

Free, MIT. Works with Claude Code; other agents untested.

## Who this is for

- Finance or ops people at big companies who have an idea for an AI app and a coding agent, but no engineering team.
- Cloud and data engineers who want a repeatable path from idea to a governed app.
- Small businesses that want an AI app on their own data without hiring a team.

## Quick start

```sh
git clone https://github.com/gwaghmar/launchcrew && sh launchcrew/install.sh
```

Start a new Claude Code session in your project folder and type `/launchcrew <what you want>`.

## How it works

One command: `/launchcrew <what I want>`. It asks one question (personal, small business, or enterprise), then runs the steps on its own. It only reads the file for the step it is on.

| Lane | Steps |
|---|---|
| Personal | idea, build, ui, deploy (Vercel) |
| Small business | idea, connect (only systems you name), build, ui, deploy |
| Enterprise | discover, idea, connect, prototype, gate, build, ui, evals and audit, launch check, deploy |

`improve` is offered once at the end of every lane.

It stops only at gates:

1. Permission before each discovery channel, any login, any outside account, and any email use.
2. After the prototype: test with users first, or build the full app.
3. Before installing packages, deploying, spending money, or writing outside the project.
4. In the UI step: two mockups built from real references (Pixlpin, plus the user's own picks); the user picks a direction.

State is saved in `.crew/` (add it to `.gitignore`). Run `/launchcrew` again and it resumes from the first missing step.

## Steps

| Step | What happens | Writes |
|---|---|---|
| discover | Read-only scan of what you can reach | `.crew/discovery.md` |
| idea | Questions that push back on user, pain, data, systems, metric | `.crew/idea.md` |
| connect | How to reach each system, who approves it, secrets | `.crew/connect.md` |
| prototype | Small read-only MCP server to test in Claude, then the decision | `.crew/prototype.md`, `.crew/decision.md` |
| build | Next.js + TypeScript + shadcn/ui + AI SDK app with spend caps and audit log | code, `.crew/build.md` |
| ui | AI chat UI with shadcn/ui AI Elements, checked at three screen sizes | code, `.crew/ui.md` |
| deploy | Vercel, AWS, GCP, Azure or Databricks Apps, after a gate | `.crew/deploy.md` |
| improve | Loop that improves the app, the UI and the skill itself | `.crew/improve.md` |

Audit, fix loop and launch check use the `ai-agent-playbook` skill.

## See it work

Illustrative, not a real run. Questions shortened.

```text
you:     /launchcrew an assistant that explains budget variances for our FP&A team
claude:  What kind of app: personal, small business, or enterprise?
you:     enterprise
claude:  Goal saved to .crew/goal.md. Starting discovery. It reads only and changes
         nothing. May I run CLI checks?
you:     Yes.
claude:  May I open your SSO portal in the browser (look only)?
you:     Yes.
claude:  May I list your connected MCP servers?
you:     Yes.
claude:  May I search Outlook by sender domain?
you:     Skip that.
claude:  .crew/discovery.md written. AWS: access confirmed. Snowflake: probably
         exists. Identity provider: Okta, probably exists.
         Idea questions: how many variance notes a month, and who writes them?
you:     About 40. Analysts.
claude:  .crew/idea.md and .crew/connect.md written. Prototype built: 3 read-only
         tools on mock data. Try it in Claude: "Why did travel cost move in October?"
claude:  Gate: test with five analysts first, or build the full app?
you:     Build it.
claude:  Built the app, the chat UI (checked at 375, 768 and 1280 px) and the audit
         log. Gate: install packages and deploy to Vercel? It will install the packages, create one project and set 2 env vars.
you:     Yes.
claude:  Live. Smoke test passed. Written to .crew/deploy.md.
```

## The playbook

The `ai-agent-playbook` skill lives in `skills/ai-agent-playbook/`. It picks a mode from what you ask and loads the matching file from its `references/` folder.

| Mode | Say this | You get |
|---|---|---|
| Plan | "What kind of agent should I build?" | One line: screen, agent shape, must-have parts, how to test |
| Build | "Build an agent that..." | A 16-step build with evals, permissions, logging and UI written first |
| Quick check | "Make the AI answer better" | A small live test and one page of findings with proof |
| Review (audit) | "Review the agent", "is this agent safe?" | A scored report over 134 items in 20 sections, plus the top 5 fixes |
| Fix loop | "Fix the findings" | One fix at a time, each marked fixed, not fixed or worse |
| Launch check | "Is it ready to launch?" | A go / not yet / not checked list, each line with evidence |
| Run routine | "Keep the live agent good" | Weekly notes, new eval tasks, alarms |
| Refresh | "Refresh the playbook" | New rules from the last 30 days, merged only after you say yes |

The 13 core rules, ranked by impact. Each cites a dated source in `skills/ai-agent-playbook/references/sources.md`.

1. Grade the outcome, not the path or the claim.
2. Start evals now: 20 to 50 tasks from real failures.
3. Separate the doer from the judge.
4. Simplest harness; re-test on every new model.
5. Keep context lean.
6. Durable state outside the window.
7. Layered permissions with a published miss rate.
8. Name tools distinctly; add input examples.
9. Exact work in code, intent in the model.
10. Agent UX: plan, gate, panel, errors.
11. Assume prompt injection gets through; limit what it can do.
12. Stack three spend caps and prove each one blocks.
13. Answers from documents: test the simple option first, then cite, refuse and check access.

How it stays current:

- Every rule cites a source with a date and a trust label (official lab guidance, vendor, blogger, older).
- New research uses only sources published or updated in the 30 days before the research date. Older rules stay.
- The skill records its last refresh date and tells you in one line if it is more than 30 days old.
- Refresh mode shows you every new source and merges only after you say yes.
- Gaps are listed in `skills/ai-agent-playbook/references/known-gaps.md`. Where no source exists, the skill says so.

FAQ:

**Does it work on any stack?** The rules are stack-neutral. The UI parts include optional guidance for React with shadcn/ui AI Elements.

**Will it change my code without asking?** The Quick check and the audit read first. The fix loop changes files only when you ask, one at a time.

**Is this legal advice?** No. The privacy, handoff and incident files cite EU AI Act text but say plainly that they are not legal advice.

**How is it tested?** `skills/ai-agent-playbook/evals/` holds tests for the skill itself and the requests used to test when it starts. See [CONTRIBUTING.md](CONTRIBUTING.md).

Write-up: https://www.govindwaghmare.me/notes/ai-agent-playbook

## What it does not do yet

- The Python lane (FastAPI + React) is planned, not built. Build is TypeScript only.
- No starter repo. The build step writes the app from instructions and current docs.
- Discovery needs your permission for each channel (CLI, browser, MCP, Outlook) and only reads. It cannot find what you cannot reach.
- No measured results yet. There are no published numbers for time saved or quality gained.
- Only Claude Code is tested. The `--host` option for Codex, Cursor and Gemini only changes the install folder.

## Install details

```sh
sh install.sh                    # launchcrew and ai-agent-playbook into ~/.claude/skills
sh install.sh --host codex       # default folder for another agent (untested)
sh install.sh --project          # ./.claude/skills. Do not commit .crew/ (access notes)
sh install.sh --dir PATH         # any skills folder
sh install.sh --force            # replace skills that already exist
```

- `--host claude|codex|cursor|gemini` only picks the default folder: `~/.claude/skills`, `${CODEX_HOME:-~/.codex}/skills`, `~/.cursor/skills`, `~/.gemini/skills`. Only claude is tested.
- `--dir` wins over `--host` and `--project`.
- The script installs every folder under `skills/`. It stops if any of them already exists, unless you pass `--force`.
- Run from a checkout it copies local files. Run on its own it clones https://github.com/gwaghmar/launchcrew to a temp folder and copies `skills/*`.
- Agents that read `AGENTS.md` can start from [AGENTS.md](AGENTS.md).

## Contributing

Rule proposals need a source URL, a date and a trust label. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## Credits

The step-file layout is inspired by garrytan/gstack (MIT). See [NOTICE.md](NOTICE.md).

## License

MIT. See [LICENSE](LICENSE). Author: Govind Waghmare.
