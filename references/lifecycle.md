# Life cycle: which mode, in which order

This page is the skill's own framing (added 2026-11-21). It adds no new rule. Every rule line points to its home file. The process lines (who is asked, the order of work, the stop rules) are the skill's own. No source in the 30-day window gives an "app type to agent type" table, so §2 is built from lists this skill already holds.

Contents: §1 the modes, §2 pick the kind of agent, §3 Build mode in phases, §4 fix after a review, §5 launch check, §6 run routine.

## 1. The modes, end to end
| Stage | Mode | Use when | It ends with | Follow |
|---|---|---|---|---|
| Plan | Pick the kind of agent | A new AI app or feature, before any code | One line: screen, agent shape, must-have parts, how to test | §2 |
| Build | Build mode | Building the agent | A working agent with tests | SKILL.md Build mode, phases in §3 |
| Check | Quick check | "Make the AI answer better", a fast look | One recommendation page, then a fix loop | quick-check-workflow.md |
| Audit | Review mode | "Review", "audit" | A scored report, 128 items | review-workflow.md |
| Fix | Fix loop | After a Quick check or an audit, when files may be changed | Each finding marked fixed, not fixed or worse | quick-check-workflow.md Step 6; §4 |
| Launch | Launch check | Before go-live, and before a prompt, tool or model change ships | A list with evidence: go, not yet, not checked, or does not apply | §5 |
| Run | Run routine | The app is live | Weekly notes, new eval tasks, alarms | §6 |
| Refresh | Refresh mode | "Refresh the playbook", or the skill is over 30 days old | New rules merged after the user's yes | refresh-workflow.md |

A question about one area only (is it safe, is it slow or costly, the chat screen) is not the full audit: review-workflow.md, "When the user asks a narrower question".

A new app goes Plan, Build, Launch, Run. An existing app starts at Check or Audit, then Fix, Launch, Run.

## 2. Pick the kind of agent
Two questions come first:
1. Is AI needed here at all? (ux-patterns.md §12)
2. "Would this be better as a button?" If yes for 80% of uses, ship the button. (chat-interface.md §6)

Then find the row. An app can match more than one row: take the parts of each.

| The app must | Screen (chat-interface.md §6, §7) | Agent shape | Must-have parts | Eval recipe |
|---|---|---|---|---|
| Do one quick defined change (translate, summarise, rewrite) | Inline action or button, not chat | Simplest harness (harness-and-loop.md §1) | Exact work in code (tools.md §7) | Outcome check (evals.md §1) |
| Answer open questions with follow-ups | Full chat | One loop (harness-and-loop.md §9) | Answer states (app-behavior.md §1); restraint and a clean stream (chat-interface.md §7) | Conversational (evals.md, "Recipes by agent type") |
| Answer with numbers from a database | An in-app assistant that knows the current context (§7); full chat when the questions are open (§6) | One loop with four small tools (data-grounding.md §1) | Numbers worked out in code (tools.md §7); table and column descriptions (data-grounding.md §2); business formulas and limits written down (§3) | Run the canonical SQL (data-grounding.md §4) |
| Answer from documents | Sidebar chat scoped to the document; numbered citations | One loop. Test a cached prompt or plain search before an index (retrieval-rag.md §1) | Citations checked in code (§5), refuse when nothing is found (§6), access control per document (§9) | Research recipe (evals.md); retrieval tested apart from answers (retrieval-rag.md §7) |
| Run a multi-step task for the user | Agent UI with a step list, not chat | One loop that writes its own plan (harness-and-loop.md §9) | Plan, approval gate, activity panel (ux-patterns.md §2 to §4); permission tiers (guardrails-and-permissions.md §3); durable state (harness-and-loop.md §3) | Check the real state, not the claim (evals.md §1) |
| Write code | IDE chat plus inline diff; an action button on every reply | One loop first. A planner only if the eval shows under-scoping without it (harness-and-loop.md §9). Parallel agents only when the work divides (§7) | Containers (guardrails-and-permissions.md §9); a separate judge (harness-and-loop.md §2) | Coding recipe (evals.md) |
| Support customers | AI chat with a visible handoff to a person | One loop. A specialist is called as a tool, and only under the three conditions below | Handoff triggers and what to tell the user (handoff-and-incidents.md §1, §5) | Conversational recipe; a simulated user (evals.md §14) |
| Work in the background on events or a schedule | Notify on exceptions, not activity (ux-patterns.md §9) | Always-on agent: inbox, timers, outbox (harness-and-loop.md §10) | Restarts and idempotent writes (harness-and-loop.md §12); spend caps and loop stops (security-and-abuse.md §11, §13) | Check the real state (evals.md §1) |
| Talk by voice | Voice screen with transcript and text fallback (multimodal-and-languages.md §8) | Voice architecture and turn taking (§7) | Greeting, disclosure, idle sessions (§9) | Voice evals and latency (§10) |
| Operate a computer or browser | As the multi-step row: a step list, not chat | One loop. Pick DOM text or screenshots per task (context-and-cost.md §8) | Approval before irreversible actions (ux-patterns.md §2) | Computer use recipe: check backend state (evals.md) |

Add-ons that apply to any row:
- The agent reads outside text (web pages, emails, uploads, table rows): hold at most two of untrusted input, sensitive data, and outside communication or state change (security-and-abuse.md §2). Add containment (guardrails-and-permissions.md §12).
- A paid key: three spend caps, each proven to block (security-and-abuse.md §11).
- Files, images, other languages: multimodal-and-languages.md. Phones: mobile.md.
- Memory across sessions: memory-and-privacy.md §A, §B.

When to use more than one loop (harness-and-loop.md §9). Keep a subagent only when one of three things is true:
1. One loop shows measured loss from a bloated context.
2. Tasks must run in parallel, each with a fresh context that is thrown away after.
3. One agent cannot pick the right tool, or its instructions clash.

A router or a multi-agent design is not the default: the clash with the vendor view is settled in harness-and-loop.md §1. Planner or no planner is settled in §9.

## 3. Build mode in phases
The 16 steps in SKILL.md keep their numbers. Work through them in these phases. Each check comes from a rule already in the skill.

Before step 1, ask the user once, at most 4 questions. Skip any that the request or the project notes answer.
1. What must the app do, and for whom? (This picks the row in §2.)
2. What does it read and touch: outside text, private data, actions that send or change things?
3. Which stack? React with Tailwind, shadcn/ui and the AI SDK means AI Elements (ai-elements.md §1).
4. What must never happen, and which actions cannot be undone?

| Phase | Steps | Check before the next phase |
|---|---|---|
| 1. Shape and tests | 1, 2 | A small end-to-end eval exists and runs (step 1; harness-and-loop.md §9) |
| 2. Safety | 3, 4 | Each spend cap is proven to block; hooks fail closed (security-and-abuse.md §3, §11) |
| 3. Core work | 5, 6, 11, and 12 when the app answers from documents. In step 11 the database part is for database apps only; its prompt and model part is for every app | Tasks pass on the outcome, not the claim (evals.md §1); every run leaves a transcript (observability.md §1) |
| 4. Screen and behaviour | 7, 8, 9, 10 | Plan, approval and error states work on the real screen (ux-patterns.md §2, §3, §6) |
| 5. Memory, handoff, launch | 13, 14, 15, 16 | The launch check in §5 |

## 4. Fix after a review
The audit ends with the top 5 fixes (review-workflow.md Step 4). The audit does not ask about file changes and saves no test questions, so this step adds both.
1. Ask the user first: may files be changed? Never deploy, and never change a live app, without the user's yes for that step.
2. Take the fixes in the report's order. Make one change at a time.
3. A fix about answer quality: before the change, write one run card for a question that shows the problem (quick-check-workflow.md Step 3; live questions need the user's yes). After the change, re-ask it and compare the two cards (Step 6).
4. Any other fix: re-score by the carry rule in review-workflow.md Step 0. An item keeps its score only if none of its evidence files changed and the model, prompt and tool list did not change.
5. Update `docs/ai-review/latest.md` with the new scores.
6. Stop when the top 5 are done, or when two re-checks in a row show no gain. Then report.

## 5. Launch check
Use before go-live and before a prompt, tool or model change ships. This check has no pass mark of its own. Each line is go, not yet, not checked, or does not apply (with the reason), each with its evidence.
For a change to a live app, line 1 is always proven again (SKILL.md Build mode, step 16). Prove another line again only when the change touches it.
1. A regression suite runs against a no-traffic revision, and a failed gate blocks the release (launch-and-measure.md §2; evals.md §8). The threshold comes from the app's own baseline runs (launch-and-measure.md §2, the skill's own note at the end).
2. Each spend cap is proven to block (security-and-abuse.md §11).
3. The agent reads outside text: an injection regression suite exists and is scored (security-and-abuse.md §8, §9).
4. The off switch is written in a runbook (handoff-and-incidents.md §8). The steps to tell users are ready (§9). Prompts can be rolled back by alias (launch-and-measure.md §3).
5. Every run leaves a transcript, and each transcript store has masking and a retention period (observability.md §1; memory-and-privacy.md §G).
6. Users are told it is AI at first contact (memory-and-privacy.md §D).
7. The last audit, if there is one: quote its verdict line and band (review-workflow.md Step 4). This check does not turn that band into a go.

## 6. Run routine
After launch. Offer it when the user asks how to keep the agent good.
| When | Do | Home |
|---|---|---|
| Every week | Read transcripts. Turn each real failure into an eval task | evals.md §9, §2 |
| On a schedule | Run the evals as a drift alarm. Watch the production signals | observability.md §10, §4 |
| Always | Track cost per successful task, and accepted, edited and rejected answers | context-and-cost.md §11; launch-and-measure.md §4 |
| On a new model | Re-test the harness one part at a time. Re-trim the prompts | harness-and-loop.md §1; prompts-and-models.md §1, §8 |
| On an incident | Stop and contain. Tell users | handoff-and-incidents.md §7 to §9 |
| Every 30 days | Refresh this skill | refresh-workflow.md |
