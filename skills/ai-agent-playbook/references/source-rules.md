# Source rules: tie-breaks, dates and Conflict lines

Use when two rules clash, when you add a rule, or in Refresh mode. Every source: `sources.md`.

## 1. Where the rules come from

Rules come from guides dated Nov 2025 to Nov 2026, plus eight sources added 2026-11-30 (five Anthropic posts from Jun 2025 to Feb 2026 and three live official docs; PAIR is older, 2019/2021, used for trust and control only).

## 2. Tie-break order

- Anthropic and other official docs or regulators beat vendor, blogger and practitioner posts.
- Setproduct (the main chat UI source) wins on chat screen layout and states, unless an official doc covers the same behaviour.
- Each specific clash is settled in exactly one "Conflict:" line in its home file (grep for it). Main ones: multi-agent router (harness-and-loop.md §1), visibility vs detail (ux-patterns.md §4). Reset vs compaction and evaluator timing are model-dependent: re-test (harness-and-loop.md §1, §5).

## 3. Date rule

- Date rule (set 2026-11-16): new research uses only sources published or last updated in the 30 days before the research date. The last window was 2026-10-17 to 2026-11-16. Older rules stay. A newer source does not win by its date alone: on a clash, the "Conflict:" line in the home file rules. The 2026-11-30 gap fill used older official sources only where "Known gaps" said no in-window source existed (`references/sources.md`, "Added 2026-11-30").

## 4. More Conflict lines

- More Conflict lines: full transcripts vs keep little (memory-and-privacy.md §G); planner vs one loop (harness-and-loop.md §9); when to defer tools (tools.md §9); reset vs compaction (context-and-cost.md §12); eval sample size (evals.md §12); messages sent during a run (app-behavior.md §5).

## 5. AI Elements rulings

- AI Elements rulings (ai-elements.md §7, confirmed 2026-11-21): the official shadcn docs win over older rules in four places. (1) Step rows sit inside the chat turn, which softens rule 10 ("activity panel apart from chat"). (2) A running row is open and closes when done. (3) Enter sends, not Cmd+Enter. (4) Scroll threshold 8 px, not 100 px. These rulings stand on AI Elements stacks.
