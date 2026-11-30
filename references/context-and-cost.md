# Context, tokens and cost

Keep the window clean, know what a run costs. Source tags are in references/sources.md.

## 1. Protect the context window
- Print few lines; log detail to files. Precompute aggregate stats (Anthropic C compiler, Feb 2026). Log line format: observability.md, section 2.
- Models are time-blind: they will run tests for hours. Print progress sparsely. Offer a `--fast` mode that runs a random 1% or 10% sample, deterministic per agent but different across machines (Anthropic C compiler, Feb 2026).
- Defer-load big tool lists and aggregate large results in code: tools.md, sections 3 and 4.

## 2. The session log is not the context window
- The full event log lives outside the window: harness-and-loop.md, section 3.
- Read slices on demand. The harness decides what enters context, and that choice also sets the prompt-cache hit rate (Anthropic managed agents, Apr 2026).

## 3. Prompt caching helps when the prefix is stable
- Keep deferred tools out of the prefix so caching holds (tools.md, section 3).
- Auto mode stage 2 reuses the stage 1 prompt with only the last instruction changed, so it is mostly a cache hit (Anthropic auto mode, Mar 2026).

## 4. Context anxiety and coherence loss
- Reset vs compaction, and which models need resets: harness-and-loop.md, section 5.

## 5. Latency wins from architecture
- Moving the harness out of the container cut time to first token about 60% at p50 and over 90% at p95, because sessions no longer paid container setup when they did not need the sandbox (Anthropic managed agents, Apr 2026).

## 6. Know the cost before you scale
Numbers to calibrate against (all Anthropic, Opus 4.5 or 4.6 era):
| Run | Time | Cost |
|---|---|---|
| Solo agent, game maker | 20 min | $9 |
| Full 3-agent harness, same prompt | 6 h | $200 |
| Simplified harness v2, browser DAW | 3 h 50 min | $124.70 |
| 16 parallel agents, 100K-line C compiler | 2 weeks | just under $20,000, 2B input / 140M output tokens |
Sources: Anthropic harness, Mar 2026; Anthropic C compiler, Feb 2026.
- v2 breakdown: planner 4.7 min $0.46; build rounds $71.08, $36.89, $5.88; QA rounds $3.24, $3.09, $4.06 (Anthropic harness, Mar 2026). QA is cheap next to building.

## 7. Track tokens per step
- What to track per task (turns, tokens, latency): observability.md, section 3.
- Set per-sub-agent context budgets; cache intermediate reasoning (MLflow, May 2026, vendor).

## 8. Computer use: DOM vs screenshots
- DOM text is fast but token-heavy; screenshots are slower but token-lean. Pick per task; evals should check the agent picks the right one (Anthropic evals, Jan 2026).

## 9. Send less per request; keep history append-only
Added 2026-11-16.
- Claude message threads (beta header `message-threads-2026-08-12`): the API keeps the conversation on the server, so each later request sends only the new messages. A thread expires 5 minutes after its last request and is deleted no more than 1 hour after its last use (Claude release notes, Nov 2026).
- Gain: with threads on for most Claude Code users, requests of 500k to 1M tokens saw median time to first token drop by about 35% (Anthropic message threads, Nov 2026, unchecked claim: no data linked).
- It is a latency fix, not a cost fix. Claude still reads the full conversation every turn, so token usage stays the same (Anthropic message threads, Nov 2026).
- A thread does not cache for you. Send a top-level `cache_control` on every request, or place breakpoints yourself. A thread request can carry at most 4 `cache_control` breakpoints (Claude message threads doc, read 2026-11-16, official doc).
- Send `system` and `tools` on the create request only. Keep `model`, `tool_choice`, `thinking` and the other fixed fields the same on every request, or the API returns 400 `thread_fingerprint_mismatch` (Claude message threads doc, read 2026-11-16, official doc).
- The doc marks threads as not ZDR eligible and not HIPAA eligible. Check that before use (Claude message threads doc, read 2026-11-16, official doc).
- Best fit: long coding agents, computer use (screenshots stay with the thread), document and image-heavy work (Anthropic message threads, Nov 2026).
- Keep history append-only apart from compaction and context editing. That keeps the cache hit rate high and no thinking is dropped. When earlier thinking was dropped on every turn, Claude Fable 5.2 thought again and used more output tokens (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, model-specific).
- To change effort mid-conversation and keep the cache, use per-message effort (beta header `mid-conversation-output-config-2026-07-01`). A new top-level effort value can invalidate the cached messages (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).

## 10. Caching and compaction: what changed in Oct and Nov 2026
Added 2026-11-16.
- OpenAI added 12-hour prompt caching for requests that are hours apart. 12-hour cache writes cost 2.5x the input token price (OpenAI API changelog, Oct 2026).
- OpenAI Agents API: context compaction now runs in the background by default and may increase token usage. Set `compaction.async` to false for blocking compaction (OpenAI API changelog, Oct 2026).
- A cache belongs to one model. An agent that switches models from turn to turn keeps two caches or loses the discount. Google quotes 75% to 90% less to resend a cached block. Route short, self-contained tasks; keep long, context-heavy turns on one model (Google cost per task, Nov 2026).
- For agents that wake up often, the system prompt, tool definitions and memory files are paid on every run. Keep that overhead lean and cache it (Anthropic always-on agents, Nov 2026).
- Compaction and starting a new session both lose detail. Save anything that must persist to memory along the way (Anthropic always-on agents, Nov 2026).
- If you prune old turns from history, mind the prompt cache (Breunig, Oct 2026, practitioner).

## 11. Measure cost per successful task; lower effort before you route
Added 2026-11-16. The Google numbers come from one run per setup on 50 short prompts with hand-set difficulty. Treat them as a method, not a benchmark.
- Metric: cost per successful task = total spend across every loop iteration, tool call, retry and thinking pass, divided by the number of tasks that pass verification (Google cost per task, Nov 2026).
- An output-token cap is a ceiling, not a thinking dial. Capping Gemini 3.8 Flash at `maxOutputTokens=300` saved nothing on easy tasks and broke 7 of the 25 hard tasks (Google cost per task, Nov 2026, one run, 50 prompts).
- Set the thinking level directly (`thinkingLevel: "LOW"`). Flash on low thinking solved all 50 tasks. Try that before you build a router (Google cost per task, Nov 2026, one run, 50 prompts).
- If the cheap path does not make the model think less on easy tasks, no router saves money, not even a perfect free one (Google cost per task, Nov 2026).
- Router questions: ask one atomic yes/no question per factor, not one broad "simple or complex". The broad question routed nearly everything to simple (Google cost per task, Nov 2026).
- Keyword and prompt-length routers do not survive new traffic: 15 of 16 (93.8%) on the tasks the rules were written from, 70.6% on 34 held-out tasks. The classifier got 34 of 34 (Google cost per task, Nov 2026, one run; the classifier is a third-party product, not endorsed by Google).
- Benchmark any router against the strongest setup with no router. Escalating to a heavier setting only pays once the low setting starts failing (Google cost per task, Nov 2026).
- Claude effort settings and their cost: prompts-and-models.md §6. Router eval method: prompts-and-models.md §5.
- A token budget shown to the model in the prompt changes how much Claude Fable 5.2 spends. On coding tasks at high and xhigh effort, removing a large budget lowered cost with equivalent performance. The finding is about text in the prompt, not the API's task budgets feature, which the testing did not cover (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc, model-specific).
- Subagents can be a large part of a session's cost. Check which model your subagents use by default (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc).
- Calibration: on one long-horizon coding benchmark Opus 5.5 cost 78% less per solved task than Opus 5, against 40% less on typical workloads (Anthropic always-on agents, Nov 2026).
- Price facts: Claude Fable 5.2 costs $8 per MTok input and $40 per MTok output (5.1 was $10 and $50). Fast mode gives up to 2.5x higher output tokens per second at $16 and $80 (Claude release notes, Nov 2026).
- Spend tracking: Anthropic's Usage and Cost Analytics API (beta header `analytics-usage-cost-2026-08-24`) reports token usage and cost grouped by model, workspace, API key and user or service account (Claude release notes, Oct 2026).

## 12. Long contexts: inertia, bad examples, stale cues
Added 2026-11-16.
- Four context failure modes to name in reviews: poisoning (a wrong fact gets in and the model cannot get past it), distraction (the context grows so long that the model focuses on it over its base knowledge), confusion (unrelated facts steer the answer), clash (tools, skills and instructions conflict) (Breunig, Oct 2026, practitioner).
- Six fixes, increasingly moved into the harness: augmentation (RAG, skills), tool loadout, quarantine (subagents with a blank history), pruning, offloading to files or a database, summarization (compaction) (Breunig, Oct 2026, practitioner).
- Context inertia: on long runs a model fixes on one hypothesis or subtask and keeps trying it. Reported fix: clear the running conversation at intervals and keep the artifacts in the environment (Breunig, Oct 2026, practitioner; he cites Anthropic, Microsoft Research and UC Berkeley work that we did not read).
- His own warning point is about 200,000 tokens: check, and reset before a big job (Breunig, Oct 2026, practitioner, personal rule of thumb).
- Conflict: Breunig resets near 200,000 tokens; Anthropic ran one continuous session with compaction on Opus 4.5 (harness-and-loop.md §5). Anthropic wins: re-test per model, and reset when you see fixation or repeated actions.
- Before compacting, a first pass that judges which turns still matter makes the summary more useful (Breunig, Oct 2026, practitioner).
- Stale text in the repo is context too. In Google's traces 13% of file-reading sessions exposed the agent to `TODO(bug/...)` or `FIXME(bug/...)` references. The agent acted on the bug in 6% of encounters, and 83% of those actions were unprompted (Google agent distraction, Nov 2026).
- Of the unprompted detours 41% chased tickets that were already closed. In over half the bug was still open and the agent widened its work (61% lookup only, 39% edited code) (Google agent distraction, Nov 2026).
- Cost per session of an unprompted detour, after controls: 70% more steps, 77% more tokens, 105% more wait time (Google agent distraction, Nov 2026).
- Fix: clean obsolete TODOs, old specs and lagging docs. Google's cleaner agent deletes a TODO only after it confirms from the bug, file and change history that the intent is obsolete; reviewers accepted over 95% of its changes (Google agent distraction, Nov 2026).

## 13. Keep the always-loaded memory layer small
Added 2026-11-16. What to store: harness-and-loop.md §11.
- Memory injected at session start costs tokens every session, and a wrong note is carried into every session. Loading a note does not guarantee the model acts on it; longer instruction files reduce adherence (Anthropic agent memory, Nov 2026).
- Keep the top layer as an index. Claude Code's auto memory loads only the first 200 lines or 25 KB of `MEMORY.md`; the rest is read or searched when needed (Anthropic agent memory, Nov 2026).
- Move detail down the hierarchy and leave links behind (Anthropic agent memory, Nov 2026).

## Do / Don't
- DO keep tool output terse and greppable.
- DO budget a run in dollars and hours before launching a long harness.
- DO report cost per successful task, not price per token (§11).
- DO lower the thinking or effort level before you build a router (§11).
- DO keep history append-only and long, context-heavy turns on one model so the cache holds (§9, §10).
- DO clean dead TODOs and stale docs from repos that agents read (§12).
- DO keep injected memory to a short index (§13).
- DON'T let a 10MB log land in context.
- DON'T expect the model to track elapsed time.
- DON'T use an output-token cap to make a reasoning model cheaper (§11).
- DON'T expect message threads to cut token cost; they cut latency (§9).
- DON'T route with keyword or prompt-length rules you have not tested on held-out tasks (§11).
