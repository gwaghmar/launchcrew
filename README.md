<p align="center"><img src="media/hero.svg" alt="AI Agent Playbook: build, review and fix an AI agent with ranked rules, dated sources and a scored audit" width="100%"></p>

# AI Agent Playbook

A skill that gives your coding agent a ranked, dated rulebook for building, reviewing and fixing AI agents and AI apps, so you get a concrete list of fixes with proof instead of generic advice.

![License: MIT](https://img.shields.io/badge/license-MIT-green)
![Claude Code skill](https://img.shields.io/badge/Claude%20Code-skill-d97757)
![SKILL.md](https://img.shields.io/badge/format-SKILL.md-blue)
![Sources dated](https://img.shields.io/badge/every%20rule-dated%20source-lightgrey)

## Quick start

```sh
git clone https://github.com/gwaghmar/ai-agent-playbook ~/.claude/skills/ai-agent-playbook
```

Start a new Claude Code session in your agent project and ask:

> Run a quick check on my agent. It answers support questions from our docs.

You get back: a short test on a few live questions, one recommendation page where each finding carries its proof, how to fix it and how to re-test it, and then a fix loop that changes one thing at a time and re-asks the question.

## What it does

The skill picks a mode from what you ask. Each mode points to a reference file in `references/`.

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

## The core rules

Ranked by impact. Each one cites a dated source in `references/sources.md`.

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

Where sources disagree, official lab docs beat vendor and blog posts, and each clash is settled in one "Conflict:" line in its home file.

## Lifecycle

```mermaid
flowchart LR
  subgraph New app
    P[Plan] --> B[Build]
  end
  subgraph Existing app
    Q[Quick check or Audit] --> F[Fix loop]
  end
  B --> L[Launch check]
  F --> L
  L --> R[Run routine]
  R -. 30 days .-> X[Refresh]
  X -. new rules .-> B
  X -. new rules .-> Q
```

Static version: [media/lifecycle.svg](media/lifecycle.svg).

## Install

### Claude Code

Personal (all projects):

```sh
git clone https://github.com/gwaghmar/ai-agent-playbook ~/.claude/skills/ai-agent-playbook
```

One project only (commit it so your team gets it):

```sh
git clone https://github.com/gwaghmar/ai-agent-playbook .claude/skills/ai-agent-playbook
```

Or use the helper, which refuses to overwrite an existing install unless you pass `--force`:

```sh
sh install.sh              # ~/.claude/skills
sh install.sh --project    # ./.claude/skills
sh install.sh --dir PATH   # any skills folder
```

### Other agents

The skill is a plain folder with a `SKILL.md` file and Markdown references. Any agent that can read a SKILL.md folder can use it: copy the folder into that agent's skills directory (or use `sh install.sh --dir PATH`). If your agent loads rules from `AGENTS.md` instead, point it at `SKILL.md`. Codex and Cursor both support this style of skill folder; check their docs for the exact directory.

The `skills` CLI from [vercel-labs/skills](https://github.com/vercel-labs/skills) installs from GitHub repos and lists Claude Code, Codex and Cursor among its targets, so this should also work (not tested by the author):

```sh
npx skills add gwaghmar/ai-agent-playbook
```

## Example output

Illustrative example, not a real audit. The shape of a Quick check result:

```text
Verdict: needs work. 2 of 3 test questions answered correctly.

1. Answer cites no source             [rule 13, retrieval-rag.md]
   Proof:   run card 2, answer has no citation, doc exists in the index
   Fix:     return citations from the API and check them in code
   Re-test: re-ask question 2, expect a cited answer or "not found"

2. Stop-loss missing on tool loop     [rule 12, security-and-abuse.md]
   Proof:   run card 3, 41 tool calls, no step cap in the code
   Fix:     add a per-run step cap and a spend cap
   Re-test: send the looping prompt, expect a clean stop

Not checked: observability (no logs available)
```

## How it stays current

- Every rule cites a source with a date and a trust label (official lab guidance, vendor, blogger, older). The full list is in `references/sources.md`.
- New research uses only sources published or updated in the 30 days before the research date. Older rules stay.
- `SKILL.md` records the last refresh date. If it is more than 30 days old, the skill tells you in one line and carries on.
- Refresh mode shows you every new source and merges only after you say yes.
- Gaps are listed, not papered over: see "Known gaps" in `SKILL.md`. Where no source exists, the skill says so instead of inventing a rule.

## FAQ

**Does it work on any stack?**
The rules are stack-neutral. The UI parts include optional guidance for React with shadcn/ui AI Elements, and say to apply the same rules with your own components elsewhere.

**Will it change my code without asking?**
The Quick check and the audit read first. The fix loop changes files only when you ask for fixes, one at a time.

**Is this legal advice?**
No. The privacy, handoff and incident files cite EU AI Act text but say plainly that they are not legal advice.

**How is it tested?**
`evals/evals.json` holds tests for the skill itself and `evals/trigger-queries.json` holds the requests used to test when it starts. See [CONTRIBUTING.md](CONTRIBUTING.md).

**Why so many references?**
`SKILL.md` stays short and loads a reference file only when the task needs it.

## Contributing

Rule proposals need a source URL, a date and a trust label. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [changelog](CHANGELOG.md).

## Write-up

How and why it was built: https://www.govindwaghmare.me/notes/ai-agent-playbook

## Author

Govind Waghmare

## License

MIT. See [LICENSE](LICENSE).
