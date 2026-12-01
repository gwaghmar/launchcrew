<p align="center">
  <img src="media/hero.png" alt="Illustrative terminal: /launchcrew asks which kind of app this is, with Enterprise, Small business and Personal as options. Headline: One command. Your AI app, live." width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2563eb"></a>
  <img alt="Claude Code skill" src="https://img.shields.io/badge/Claude%20Code-skill-2563eb">
  <img alt="4 gates" src="https://img.shields.io/badge/safety%20gates-4-f59e0b">
  <a href="https://github.com/gwaghmar/launchcrew/actions/workflows/check.yml"><img alt="check" src="https://github.com/gwaghmar/launchcrew/actions/workflows/check.yml/badge.svg"></a>
  <a href="https://github.com/gwaghmar/launchcrew/releases"><img alt="release" src="https://img.shields.io/github/v/release/gwaghmar/launchcrew?color=f59e0b"></a>
</p>

You have an idea for an AI app on your company's data. You have a coding agent. You do not have an engineering team.

Type one command. launchcrew takes the agent from an access check to a deployed app, and stops only where a person should decide. Free, MIT, built for Claude Code.

<p align="center">
  <img src="media/demo.svg" alt="Animated terminal: /launchcrew runs discover, idea, connect, prototype, a gate, build, ui mockups and deploy." width="100%">
  <br><sub>Illustrative, not a real run.</sub>
</p>

## Quick start

```sh
git clone https://github.com/gwaghmar/launchcrew && sh launchcrew/install.sh
```

Start a new Claude Code session in your project folder. Type `/launchcrew <what you want>`.

## Pick a lane

It asks one question: personal, small business or enterprise. Then it runs that lane in order.

| Lane | Steps |
|---|---|
| Personal | idea, build, ui, deploy |
| Small business | idea, connect, build, ui, deploy |
| Enterprise | discover, idea, connect, prototype, gate, build, ui, evals and audit, launch check, deploy |

At the end of every lane it offers `improve` once. Progress is saved in `.crew/` (add it to `.gitignore`). Run `/launchcrew` again and it picks up at the first missing step.

It also copies `templates/panel.html` to `.crew/panel.html`, a page you open in a browser to see the lane, steps, gates and mockups at a glance.

<p align="center">
  <img src="media/panel.png" alt="The progress page: steps 6 of 10 done, four gates, two mockups and the files in .crew." width="900">
</p>

## Where it stops

<p align="center">
  <img src="media/gate.png" alt="Illustrative terminal: Gate 3 asks to install packages and deploy to Vercel, with the commands npm install and vercel deploy listed first, and the options Yes, deploy (Recommended) and Not yet." width="900">
</p>

1. Permission before each discovery channel, any login, any outside account and any email use.
2. After the prototype: test with users first, or build the full app.
3. Before it installs packages, deploys, spends money or writes outside the project.
4. In the UI step: two mockups built from real references (Pixlpin and your own picks). You choose one.

A yes covers only that gate. Real company data waits for the data owner's approval.

## Who it is for

- Finance and ops people at big companies with an AI app idea and no engineering team.
- Cloud and data engineers who want a repeatable path from idea to a governed app.
- Small businesses that want an AI app on their own data without hiring a team.

## What each step does

| Step | What happens | Writes |
|---|---|---|
| discover | Read-only scan of what you can reach | `.crew/discovery.md` |
| idea | Questions that push back on user, pain, data, systems, metric | `.crew/idea.md` |
| connect | How to reach each system, who approves it, secrets | `.crew/connect.md` |
| prototype | Small read-only MCP server to try in Claude, then the decision | `.crew/prototype.md`, `.crew/decision.md` |
| build | Next.js, TypeScript, shadcn/ui and AI SDK app with spend caps and an audit log | code, `.crew/build.md` |
| ui | AI chat UI with shadcn/ui AI Elements, checked at three screen sizes | code, `.crew/ui.md` |
| deploy | Vercel, AWS, GCP, Azure or Databricks Apps, after a gate | `.crew/deploy.md` |
| improve | Loop that improves the app, the UI and the skill itself | `.crew/improve.md` |

You set the model per task with env vars. The audit, fix loop and launch check use the `ai-agent-playbook` skill.

## What a run looks like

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

## How it compares

| | A blank prompt | A generic skill pack | launchcrew |
|---|---|---|---|
| Starting point | You write each prompt | You pick which skill to run | One command, then a lane |
| Order of work | Whatever you remember | Up to you | Fixed steps, saved in `.crew/` |
| Stops for a person | Only if you ask | Depends on the pack | Four named gates |
| Company access | Not checked | Not its focus | Read-only discovery, asks per channel |
| Scope | Anything | Anything | AI apps, idea to deploy |

It does less than a general pack on purpose. It only covers the path from idea to a deployed AI app.

## The playbook

The second skill in this repo is `ai-agent-playbook`. It runs the audit, fix loop and launch check steps, and you can use it alone. It is a ranked set of rules for building, reviewing and fixing AI agents. Every rule cites a dated source with a trust label.

| Mode | Say this | You get |
|---|---|---|
| Plan | "What kind of agent should I build?" | One line: screen, agent shape, must-have parts, how to test |
| Build | "Build an agent that..." | A 16-step build with evals, permissions, logging and UI written first |
| Quick check | "Make the AI answer better" | A small live test and one page of findings with proof |
| Review (audit) | "Review the agent", "is this agent safe?" | A scored report over 134 items in 20 sections, plus the top 5 fixes |
| Fix loop | "Fix the findings" | One fix at a time, each marked fixed, not fixed or worse |
| Launch check | "Is it ready to launch?" | A go, not yet or not checked list, each line with evidence |
| Run routine | "Keep the live agent good" | Weekly notes, new eval tasks, alarms |
| Refresh | "Refresh the playbook" | New rules from the last 30 days, merged only after you say yes |

Read the [full skill](skills/ai-agent-playbook/SKILL.md), the sources in `skills/ai-agent-playbook/references/sources.md` and the known gaps in `skills/ai-agent-playbook/references/known-gaps.md`. Write-up: https://www.govindwaghmare.me/notes/ai-agent-playbook

## Tests

Run on 2026-12-01 against v2.0.0. Small run: one try per case, no run without the skill for comparison, graded by hand.

| Check | Result |
|---|---|
| Behaviour evals, 9 cases, 50 checks | 48 pass, 2 fail |
| Trigger queries, 10 that should load the skill | 8 loaded it (5 as a skill call, 3 by reading its files) |
| Trigger queries, 10 that should not | 0 loaded it |

- Fail: after "test with users", `decision.md` held `**Choice:** test`, not the exact text `Choice: test`. The next run still understood it.
- Fail: after "no" at the deploy gate, `goal.md` listed the blockers but not what the user must do.
- The deploy case ran twice. The first test app was too thin, so no gate appeared. The result counts the second run, with a fuller app and a message asking to see the gate.
- The behaviour runs had no terminal. Package installs, real access checks, deploys, the UI step and the audit steps were not tested.
- A trigger counts if the skill loaded within 3 turns, in a folder with the skill installed. The `skill-creator` trigger script gave no usable result: runs hit a usage limit, and it counts a miss when another tool is used first.

After fixes (v0.3.0 of the skill): the 2 failed cases and the resume case were rerun once each and passed (`Choice: test` written exactly, `User must do:` written, status line printed). The 2 missed trigger queries loaded the skill on one rerun each. Same limits: one try, graded by hand.

Cases and queries are in `skills/launchcrew/evals/`.

## Not done yet

- The Python lane (FastAPI and React) is planned. Build is TypeScript only.
- No starter repo. The build step writes the app from instructions and current docs.
- Discovery needs your yes for each channel (CLI, browser, MCP, Outlook) and only reads. It cannot find what you cannot reach.
- No measured results for time saved or quality gained. The tests above only check behaviour.
- Only Claude Code is tested. The `--host` option for Codex, Cursor and Gemini only changes the install folder.

## Install options

```sh
sh install.sh                    # launchcrew and ai-agent-playbook into ~/.claude/skills
sh install.sh --host codex       # default folder for another agent (untested)
sh install.sh --project          # ./.claude/skills. Do not commit .crew/ (access notes)
sh install.sh --dir PATH         # any skills folder
sh install.sh --force            # replace skills that already exist
```

- `--host claude|codex|cursor|gemini` only picks the default folder: `~/.claude/skills`, `${CODEX_HOME:-~/.codex}/skills`, `~/.cursor/skills`, `~/.gemini/skills`. Only claude is tested.
- `--dir` wins over `--host` and `--project`.
- The script installs every folder under `skills/`. It stops if one already exists, unless you pass `--force`.
- From a checkout it copies local files. Run on its own, it clones https://github.com/gwaghmar/launchcrew to a temp folder and copies `skills/*`.
- Agents that read `AGENTS.md` can start from [AGENTS.md](AGENTS.md).

## FAQ

**Does it touch my company systems?** It only reads, and only after you say yes to each channel. It never creates, changes or deletes anything, masks IDs and never writes secrets to disk. Deploys and installs have their own gate.

**Does it need admin rights?** No. It checks what you can already reach. If you cannot reach a system, it records that and tells you who to ask. It does not sign in or create accounts for you.

**Which model does it use?** The one you already run in Claude Code. The app it builds lets you set a fast model and a main model through env vars.

**Can I use it for a personal app?** Yes. The personal lane is idea, build, ui and deploy to Vercel.

**Does it cost money?** The skill is free and MIT. Your model usage and any hosting you pick cost what they cost. The deploy gate tells you what it will create before anything runs.

**Does it support Python?** Not yet. If you need Python, it says so and offers the TypeScript lane or a plain plan.

**Will it change my code without asking?** It writes only inside `.crew/` and the app folder. Installing packages and deploying are gated.

## Star history

<a href="https://star-history.com/#gwaghmar/launchcrew&Date">
  <img alt="Star history chart" src="https://api.star-history.com/svg?repos=gwaghmar/launchcrew&type=Date" width="600">
</a>

## Contributing

Rule proposals need a source URL, a date and a trust label. Lane or step ideas go in a "Lane or step request" issue. See [CONTRIBUTING.md](CONTRIBUTING.md), the [changelog](CHANGELOG.md), the [code of conduct](CODE_OF_CONDUCT.md) and [SECURITY.md](SECURITY.md).

## Credits

The step-file layout is inspired by [garrytan/gstack](https://github.com/garrytan/gstack) (MIT). UI references in the mockup step come from [Pixlpin](https://pixlpin.com). See [NOTICE.md](NOTICE.md).

## License

MIT. See [LICENSE](LICENSE). Author: Govind Waghmare.
