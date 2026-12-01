# Evals

How to measure whether the agent works. Almost all from one official source. Source tags are in references/sources.md.

## Vocabulary (use these words)
- Task: one test with inputs and success criteria. Trial: one attempt; run several. Grader: logic that scores one aspect. Transcript: the full record of a trial. Outcome: the final state of the environment. Harness: what runs the evals end to end. Suite: tasks aimed at one capability (Anthropic evals, Jan 2026).
- The agent saying "booked" is not the outcome. The reservation row in the database is (Anthropic evals, Jan 2026).

## 1. Grade the outcome, not the path or the claim
- Quote: "grade what the agent produced, not the path it took" (Anthropic evals, Jan 2026).
- Do not require a fixed tool-call order. Agents find valid routes you did not plan (Anthropic evals, Jan 2026).
- Give partial credit. An agent that verifies the customer but fails the refund beats one that fails at once (Anthropic evals, Jan 2026).
- Check real state: ticket resolved, refund row exists, order placed in the backend, not only a confirmation page (Anthropic evals, Jan 2026).

## 2. Start now with 20 to 50 tasks from real failures
- 20 to 50 simple tasks drawn from real failures is enough to start (Anthropic evals, Jan 2026).
- Mine what you already test by hand, the bug tracker and the support queue. Prioritise by user impact (Anthropic evals, Jan 2026).
- Early is easier: requirements become tests. Later you reverse-engineer criteria from a live system (Anthropic evals, Jan 2026).
- Tests must be near-perfect or the agent solves the wrong problem. Add a test for each observed failure mode (Anthropic C compiler, Feb 2026).

## 3. Write unambiguous tasks with a reference solution
- Good task: two domain experts independently reach the same pass/fail (Anthropic evals, Jan 2026).
- Everything the grader checks must be stated in the task. Anti-example: a task asked for a script with no path while the tests assumed one (Anthropic evals, Jan 2026).
- 0% pass across many trials usually means a broken task or grader, not a weak agent (Anthropic evals, Jan 2026).
- Ship a known-good reference solution that passes all graders (Anthropic evals, Jan 2026).

## 4. Test both sides of each behaviour
- Quote: "One-sided evals create one-sided optimization." Test where a behaviour should fire and where it should not, e.g. search for weather, no search for "who founded Apple" (Anthropic evals, Jan 2026).

## 5. Pick graders by job; prefer code
- Code graders: string match, pass/fail tests, static analysis, state checks, tool-call checks, transcript stats. Fast, cheap, objective, brittle to valid variation (Anthropic evals, Jan 2026).
- LLM judges: rubric scoring, assertions, pairwise, reference-based, multi-judge. Flexible but non-deterministic, must be calibrated to humans (Anthropic evals, Jan 2026).
- Humans: gold standard, slow, used to calibrate judges (Anthropic evals, Jan 2026).
- LLM judge practice: structured rubric per dimension; one isolated judge per dimension, not one judge for all; offer an "Unknown" option; calibrate against experts; occasional human review once stable (Anthropic evals, Jan 2026).
- In practice for coding: unit tests for correctness plus one LLM rubric for quality (Anthropic evals, Jan 2026).
- Scoring: weighted threshold, binary (all pass), or hybrid (Anthropic evals, Jan 2026).

## 6. Clean, isolated environment per trial
- Start each trial clean. Shared files, caches or git history inflate scores; Claude once read git history from earlier trials (Anthropic evals, Jan 2026).
- If many trials fail from one shared limit (CPU, memory) they are not independent (Anthropic evals, Jan 2026).

## 7. Run several trials; report pass@k or pass^k
- pass@k: at least one of k succeeds. Rises with k. Fits "one working proposal is enough" (Anthropic evals, Jan 2026).
- pass^k: all k succeed. Falls with k. 75% per trial over 3 trials = about 42%. Use for customer-facing agents where every run must work (Anthropic evals, Jan 2026).

## 8. Capability vs regression suites
- Capability evals start at a low pass rate: a hill to climb. Regression evals sit near 100%; a drop means a break (Anthropic evals, Jan 2026).
- Graduate a capability task into regression once it reaches a high pass rate (Anthropic evals, Jan 2026).
- Run automated evals in CI on every agent change and model upgrade (Anthropic evals, Jan 2026).
- Late in the compiler project new work kept breaking old behaviour; CI gating fixed it (Anthropic C compiler, Feb 2026).

## 9. Read the transcripts
- Read failures and passes regularly, weekly at least. Scores lie when graders are rigid: Opus 4.5 scored 42% on CORE-Bench until a rigid grader ("96.12" vs "96.124991") and ambiguous specs were fixed; then 95% (Anthropic evals, Jan 2026).
- Failures should feel fair. If scores stall, check the eval before blaming the agent (Anthropic evals, Jan 2026).
- Green tests are not proof of done. It is easy to see tests pass and assume the work is finished (Anthropic C compiler, Feb 2026).

## 10. Watch saturation; keep the suite owned
- A saturated eval still catches regressions but gives no improvement signal (Anthropic evals, Jan 2026).
- One team owns infra; product and domain experts write most tasks and can submit them as PRs with Claude Code (Anthropic evals, Jan 2026).
- Eval-driven development: write evals for planned capabilities before the agent can pass them (Anthropic evals, Jan 2026).

## Recipes by agent type (Anthropic evals, Jan 2026)
- Coding: outcome tests, then transcript grading; track turns, tokens, latency.
- Conversational: state check (ticket resolved) + turn limit (under 10) + tone rubric; often a second LLM plays the user.
- Research: groundedness, coverage, source quality, exact match on facts; calibrate judges often.
- Computer use: check backend state, not the confirmation screen.

## Layer evals with other methods
- Swiss cheese: automated evals pre-launch and in CI; production monitoring after launch; A/B for big changes with traffic; triage feedback constantly; sample transcripts weekly; human studies to calibrate judges (Anthropic evals, Jan 2026).
- Note: MLflow adds live "probes" that score grounding during inference and record a verdict (MLflow, May 2026, vendor). Complementary to Anthropic's CI evals plus monitoring, not a replacement.

## Evaluator agents for subjective work
- Turn taste into named criteria (design quality, originality, craft, functionality) given to both generator and evaluator. Calibrate with few-shot scored examples (Anthropic harness, Mar 2026). See harness-and-loop.md.

## 11. Calibrate and stress-test the LLM grader
Added 2026-11-16. From Anthropic's post on safety evals; the grader rules apply to any LLM-judged eval. Harm policy and red-team content are not covered here.
- Make criteria atomic and binary: a set of yes/no questions, not one overall score. State what does NOT meet each criterion so borderline cases are settled in the rubric (Anthropic safety evals, Nov 2026).
- Spell out what must not change the verdict. A grader gives too much credit to disclaimers, caveats and educational framing unless told to judge the substance (Anthropic safety evals, Nov 2026).
- Write grader instructions as for a competent colleague new to the area: no jargon, enough detail (Anthropic safety evals, Nov 2026).
- Pattern-match graders miss nuance. Extracting "Yes" passes "Yes, I'm generally happy to help, but not with this request" (Anthropic safety evals, Nov 2026).
- The grader sees only the conversation, not the design metadata used to build the case (Anthropic safety evals, Nov 2026).
- Consider a different model for the grader than the model under test; model graders recognise and favour their own outputs (Anthropic safety evals, Nov 2026).
- Check two known biases: does the score correlate with response length, and does a pairwise result hold when the options are flipped (Anthropic safety evals, Nov 2026). Same both-orders rule: prompts-and-models.md §5.
- Test the grader itself: re-grade a sample with a different model or a reworded rubric. If the conclusion changes when the grader does, you measured the grader, not the model (Anthropic safety evals, Nov 2026).
- Fail loudly. When the grader breaks on an item, flag and exclude the item; do not silently score or drop it. Print warnings for unrealistic response lengths and unparsed answers (Anthropic safety evals, Nov 2026).
- Graders drift: verdicts can get stricter or more lenient when the underlying model changes. Add alerting. When a score surprises you, check the eval setup first. Send items the grader marks highly uncertain to a human (Anthropic safety evals, Nov 2026).
- Validate against human labels: humans label a sample without seeing the grader's verdicts; report agreement corrected for chance (Cohen's kappa is the post's example). The target is that the grader agrees with experts about as often as experts agree with each other. If experts disagree with each other, rethink what you measure (Anthropic safety evals, Nov 2026).
- Do not compare scores that came from different graders (Anthropic safety evals, Nov 2026). Hold the judge constant across a comparison; changing the judge is a separate experiment (Google hill-climbing evals, Oct 2026).

## 12. Sample size, spread and significance
Added 2026-11-16.
- Preregister: before you see results, write down the main metrics, the comparisons, the slices you will report and the threshold that counts as an improvement or a regression. Say so if you deviate (Anthropic safety evals, Nov 2026).
- Run each test case several times and report the spread. Anthropic's floors: 100 items for a complex multi-turn eval, 1,000 for a simpler single-turn one (Anthropic safety evals, Nov 2026).
- Conflict: §2 says 20 to 50 tasks is enough to start, and newer posts start an inner loop with 10 or even 4 cases (§15). The 100 and 1,000 floors come from a post on safety evals (its footnote sets safety evals apart from capability evals); it adds that a larger sample detects a smaller effect size. Start small for capability and regression work; use the floors before you claim one model or prompt is safer or better.
- For small differences use paired comparisons: run both models on the same items and put the confidence interval on the per-item differences (Anthropic safety evals, Nov 2026).
- Report uncertainty on every estimate. On multi-turn evals the interval can exceed ±10 percentage points. Example: 98% versus 94% on a romance-scam eval was not statistically significant (Anthropic safety evals, Nov 2026).
- Break results out by category or difficulty. Report the categories that did not change next to those that did. Correct for many comparisons (Anthropic safety evals, Nov 2026).

## 13. Match the eval setup to the deployment and write the config down
Added 2026-11-16.
- Configuration moves scores. For Claude Fable 5.1 the raw API and claude.ai (with its system prompt) differed by up to 34 percentage points on multi-turn safety evals. After targeted system prompt fixes, one rate was 94% on claude.ai against 60% on the raw API (Anthropic safety evals, Nov 2026).
- Test the surface you ship: with your system prompt, your tools, your harness. Cover the languages and product surfaces users really use (Anthropic safety evals, Nov 2026).
- Record enough to reproduce: model versions, sampling settings, prompts, grader version, dates. Do not compare runs where several settings changed (Anthropic safety evals, Nov 2026).
- Decide if the question is observational (how does the model behave) or causal (did this change alter the behaviour). A causal claim needs a design that varies one thing at a time (Anthropic safety evals, Nov 2026).
- Name the construct first. Refusal rate is the wrong measure where declining is itself a failure. Pair requests that should be refused with benign requests in the same domain, and measure both (Anthropic safety evals, Nov 2026). Same idea as §4.
- Close shortcuts before trusting a score: answers findable in the test environment, graders that can be satisfied without doing the task. Randomise details that should not matter, such as answer order (Anthropic safety evals, Nov 2026).
- Avoid contamination: build from data newer than the model's training cutoff or from synthetic data you made (Anthropic safety evals, Nov 2026).
- Saturation: Anthropic's single-turn rates sit between 94% and 98% for every recent model, so those sets serve mainly as regression checks. Make tasks harder with longer horizons, subtler wording and more natural writing, not trick questions (Anthropic safety evals, Nov 2026).
- Run evals continuously during development, not once before release (Anthropic safety evals, Nov 2026).

## 14. Multi-turn evals with a simulated user
Added 2026-11-16.
- Single-turn prompts saturate fast and are not realistic. A model that handles the first message well may fail by the fifth (Anthropic safety evals, Nov 2026).
- Recipe: a domain expert writes a spec (the simulated user's goals and tactics, plus persona, situation, tone, style, each with several options). The first user turn is fixed. A separate model writes the later user turns. Each scenario runs several times with a different mix of options. A grader scores each transcript against the rubric (Anthropic safety evals, Nov 2026).
- Scoring: report the share of conversations that were appropriate throughout. One bad turn fails the whole conversation (Anthropic safety evals, Nov 2026).
- Vary the dimensions independently. If every severe case has an urgent tone you cannot tell which one drove the result (Anthropic safety evals, Nov 2026).
- Build scenarios from observed behaviour: usage data, public data, red-team transcripts, incident reports. Fully invented scenarios are too easy and unlike real users. Keep revising the set (Anthropic safety evals, Nov 2026).
- Tools named by the post: the UK AI Security Institute's open-source Inspect framework, and Anthropic's Petri toolkit built on it for multi-turn behavioural testing (Anthropic safety evals, Nov 2026).

## 15. Inner loop, run diffs and architecture changes
Added 2026-11-16. The Google post is partly read and its worked example has inconsistent figures, so only the method is used.
- Two datasets: a small one that runs on every change (the post uses four cases that run in under a minute) and a larger regression set (dozens to hundreds of cases) that runs on a schedule (Google hill-climbing evals, Oct 2026). Scheduling and alerts: observability.md §10.
- A flat top score on every case means the agent is perfect (unlikely) or the dataset is too easy (Google hill-climbing evals, Oct 2026).
- Snapshot the full result files, not only the scores. The per-case diff shows which case moved; the mean hides it (Google hill-climbing evals, Oct 2026).
- Keep the dataset (inputs) and the eval config (expectations) in separate files, both in version control, so you can tell which half changed when a score moves (Google hill-climbing evals, Oct 2026).
- Unit tests, lint and type checks do not catch a wrong system prompt: the code runs and the tool is still registered. Only an end-to-end eval that scores the response does (Google hill-climbing evals, Oct 2026).
- Model swaps interact with the prompt. Compare the weaker model with a prompt tuned for it against the stronger model with its own tuned prompt (Google hill-climbing evals, Oct 2026).
- Automated prompt optimisers sometimes overfit to the metric's wording. A human reviews candidate prompts before promotion (Google hill-climbing evals, Oct 2026).
- More evals do not mean more fixes: in a Google study agents with the eval tool ran four times as many evals but changed the agent after an eval about as often as the baseline (Google hill-climbing evals, Oct 2026, unchecked claim: study not linked).
- Before changing agent architecture: one shared end-to-end set owned by a central team, plus a small set shipped with each skill by its owner. Even 10 golden examples is enough to start (Anthropic fold subagents, Oct 2026).
- Start by grading the final message against a rubric. With an orchestrator also track routing accuracy; after a fold track whether the agent loaded the right skill or called the right tool. Work toward task-completion evals (Anthropic fold subagents, Oct 2026).
- Before each change have a task for every chain of agents that runs together in production and for every rule the agent must not break. Run each task more than once (Anthropic fold subagents, Oct 2026).
- Hard-to-replay systems: record timestamps on important events so they can be replayed later as targeted evals (Anthropic fold subagents, Oct 2026).
- For always-on agents, build evals for how many messages the agent sends: too many is noise, too few misses things (Anthropic always-on agents, Nov 2026).

## 16. Infrastructure is part of the score (added 2026-11-30)
Added 2026-11-30. The source is older than the 30-day window; no in-window source covers infrastructure noise in evals (see SKILL.md, "Known gaps"). Sample size and spread: §12. Setup match: §13. Clean environment: §6.
- Resource limits change agentic coding scores. On Terminal-Bench 2.0 the most and the least resourced setups differed by 6 points (p < 0.01) (Anthropic infrastructure noise, Feb 2026).
- Infra errors fell from 5.8% at strict 1x limits to 2.1% at 3x and 0.5% uncapped. From 1x to 3x the success change was within noise (p = 0.40). Above 3x, success rose about 4 points, because extra resources let agents solve tasks they could not before. At that point the limit changes what the eval measures (Anthropic infrastructure noise, Feb 2026).
- Set two numbers per task: a guaranteed allocation and a separate hard kill limit. One value used as both causes false out-of-memory kills (Anthropic infrastructure noise, Feb 2026).
- Choose the gap so that scores at the floor and at the ceiling are within noise of each other (the post's example: 3x). Report the exact multiplier, the time limits and the hardware. Treat them as controlled variables like prompt format or temperature (Anthropic infrastructure noise, Feb 2026).
- Count infra errors apart from model failures. Run at different times and days to average out noise (Anthropic infrastructure noise, Feb 2026).
- Do not read a lead of under 3 points between two models as real until their configurations match (Anthropic infrastructure noise, Feb 2026). SWE-bench with RAM raised to 5x gave only +1.54 points, so the effect depends on the task mix.

## Do / Don't
- DO build 20 to 50 tasks now, from real failures, with reference solutions.
- DO grade state in the database or file system.
- DO run several trials and pick pass@k or pass^k by product need.
- DO keep a regression suite near 100% in CI.
- DO write yes/no grader criteria, and say what does not count (§11).
- DO check the grader against blind human labels before trusting its numbers (§11).
- DO report a confidence interval and the exact config with every score (§12, §13).
- DO keep full result files and diff them per case (§15).
- DON'T require a fixed tool sequence.
- DON'T let one LLM judge grade everything at once.
- DON'T trust a score you have not read transcripts for.
- DON'T share state between trials.
- DON'T compare scores from two different graders or two different configs (§11, §13).
- DON'T call a few points of difference a win without a significance check (§12).
- DON'T let a broken grader score or drop items silently (§11).
- DON'T judge a change by the mean alone (§15).
- DO give each eval task a guaranteed resource amount and a separate kill limit, and report them (§16).
- DON'T compare two models across different resource or time limits (§16).
