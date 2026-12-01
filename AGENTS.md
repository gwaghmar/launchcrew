# AGENTS.md

launchcrew is one skill that takes an idea for an AI app from first question to deployed app. The user types `/launchcrew <what I want>`. It runs the steps on its own and stops only at gates. Repo: https://github.com/gwaghmar/launchcrew (MIT).

## Where things live

- `skills/launchcrew/SKILL.md`: the router. Read it first.
- `skills/launchcrew/steps/*.md`: one file per step (discover, idea, connect, prototype, build, ui, deploy, improve). Read only the file for the step you are running.
- `skills/launchcrew/templates/`: templates for the files written to `.crew/`.
- `skills/ai-agent-playbook/SKILL.md`: audit, fix loop and launch check. Read a reference only when a step names it.

Design details: `docs/kit-design.md`.

## How to run it

1. Read `skills/launchcrew/SKILL.md`. Ask one question: personal, small business or enterprise. Write `.crew/goal.md`.
2. Run the lane's steps in order. Read only that step's file. Each step writes its done-file (discovery.md, idea.md, connect.md, prototype.md, decision.md, build.md, ui.md, audit.md, launch.md, deploy.md, improve.md). Resume from the first missing one. Offer `improve` once at the end.
3. Stop only at gates: permission per discovery channel, login, outside account or email use; the choice after the prototype; before installing packages, deploying, spending or writing outside the project; the mockup pick in the UI step.

## Rules that always apply

- Discovery is read-only. Ask before each channel (CLI, browser, MCP, Outlook). Never create, change or delete anything, never write secrets to disk, never store message bodies.
- Real company data needs data-owner approval first. Use mock data until then.
- Write only inside `.crew/` and the app folder. Deploy only after its gate.
- Never invent numbers or sources. If a fact is unknown, say so.
- Plain words. No em dashes in Markdown.

## Install

`sh install.sh` copies every folder under `skills/` (launchcrew and ai-agent-playbook) into `~/.claude/skills`. Options: `--host claude|codex|cursor|gemini` (picks the default folder; only claude is tested), `--project`, `--dir PATH`, `--force`.
