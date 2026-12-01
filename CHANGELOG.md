# Changelog

## v2.0.0 (2026-11-30)

Renamed to launchcrew. Repo moves to gwaghmar/launchcrew; GitHub redirects the old URL.

- Skills moved from the repo root to `skills/`. The playbook is now `skills/ai-agent-playbook/` with its `references/`, `assets/` and `evals/`. The skill name is unchanged.
- One new skill, `launchcrew`. The user types `/launchcrew <what I want>`. It asks one question (personal, small business or enterprise), picks a lane, runs the steps on its own and stops only at gates.
- Steps are files in `skills/launchcrew/steps/`: discover, idea, connect, prototype, build, ui, deploy, improve. Only the file for the current step is read. Templates are in `skills/launchcrew/templates/`.
- Build, ui, deploy and improve are new. Build is Next.js + TypeScript + shadcn/ui + AI SDK with spend caps and an audit log. The Python lane is planned.
- `install.sh` installs every skill under `skills/` (two) and has `--host claude|codex|cursor|gemini`. Only claude is tested.
- CI checks reference paths in each `SKILL.md` and in the step files, and the frontmatter keys and name of every `SKILL.md`.
- New `AGENTS.md`, `NOTICE.md` and `docs/kit-design.md`. README rewritten.

## v1.1.0 (2026-11-30)

Restructure. No rule, number or source changed.

- SKILL.md now has the standard sections: Overview, When to Use, Prerequisites, How It Works, Core rules, Examples, Limitations, Safety and side effects, Sources and related skills.
- Description cut from 958 to 758 characters and quoted, so the frontmatter is valid strict YAML. Catalog fields (risk, source, category, tags, date added, author) sit under `metadata`.
- New `references/source-rules.md` holds the tie-break detail, the date rule, the Conflict line list and the AI Elements rulings that were at the top of SKILL.md.
- New `references/known-gaps.md` holds the list of open gaps. SKILL.md keeps the "Known gaps" heading, its rule and a pointer.
- Trigger test and evals not re-run after this change.

## v1.0.0 (2026-11-30)

First public release.

- Ranked core rules for building and running AI agents, each with a dated source.
- Eight modes: plan, build, quick check, review (audit), fix loop, launch check, run routine, refresh.
- A scored 134-item audit in 20 sections, with a report template and a Quick check report template.
- Reference files for the loop, tools, context and cost, evals, permissions, security, retrieval, memory, observability, chat UI, AI Elements, app behavior, mobile, handoff and launch, plus new sections on MCP security, computer-use and browser agents, tool design, Agent Skills packaging, multi-agent orchestration and tracing, and eval infrastructure noise.
- Evals for the skill itself and a starter eval-task file.
- Install helper, issue and pull request templates, and a CI check for JSON, reference paths and em dashes.
