# AI Agent Playbook

A skill for Claude Code and other agents that load `SKILL.md` skills. It is a playbook for planning, building, testing, reviewing, launching and running AI agents and AI apps.

## What is inside

- 13 ranked rules, ordered by impact.
- 8 modes: plan, build, quick check, review (the audit), fix loop, launch check, run routine, refresh.
- A 128-item audit in 20 sections, with a report template.
- Reference files in `references/`: agent loop, tools, context and cost, evals, guardrails and permissions, security and abuse, retrieval, data grounding, memory and privacy, observability, prompts and models, chat UI and UX patterns, AI Elements, app behavior, mobile, multimodal and languages, handoff and incidents, launch and measure, and what top apps do.
- Its own evals in `evals/` and a starter task file in `assets/`.

## Install

Copy this folder into your skills folder, or clone it:

```
git clone https://github.com/gwaghmar/ai-agent-playbook ~/.claude/skills/ai-agent-playbook
```

## How it triggers

The skill loads when the work touches an agent or an AI app. Example requests:

- "review the agent"
- "add evals"
- "is it ready to launch"
- "is this agent safe"
- "the agent is slow or expensive"
- "what kind of agent should I build"

## Sources

Each rule cites a dated source. Every source, date and trust label is listed in `references/sources.md`. This is engineering guidance, not legal advice.

## Write-up

https://www.govindwaghmare.me/notes/ai-agent-playbook

## Author

Govind Waghmare

## License

MIT. See `LICENSE`.
