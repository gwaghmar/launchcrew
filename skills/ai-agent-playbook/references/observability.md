# Observability

Seeing what the agent did, in dev and in production. Source tags are in references/sources.md.

## 1. Record the full transcript, outside the context window
- Transcript = outputs, tool calls, reasoning, intermediate results. With the Anthropic API it is the final messages array (Anthropic evals, Jan 2026).
- The session event log itself: harness-and-loop.md, section 3.
- Retention, masking and access for transcripts and traces: memory-and-privacy.md, section G. Its Conflict line settles "full transcript" vs "keep little": log every run, mask chat text by default, keep readable text only per named purpose. (CNIL session replay, Nov 2026, regulator, translated, by analogy)
- Debugging failed when the only window into a stuck session was a WebSocket stream that could not tell a harness bug from a dead container (Anthropic managed agents, Apr 2026).

## 2. Log for grep, not for reading
- One line per error with `ERROR` and the reason. Details to files. Per-run log at `agent_logs/agent_<commit>.log` (Anthropic C compiler, Feb 2026).

## 3. Track these per task
- Turns, tool calls, total tokens, latency: time to first token, output tokens/sec, time to last token. Error rate on a static task bank (Anthropic evals, Jan 2026).
- Tokens per workflow step as a first-class metric (MLflow, May 2026, vendor).

## 4. Production monitoring after launch
- Monitoring gives real behaviour at scale but is reactive, noisy and has no grading ground truth. Pair it with automated evals pre-launch and A/B for big changes (Anthropic evals, Jan 2026). Full layering: evals.md, "Layer evals with other methods".
- User complaints should not be the main detector (Anthropic evals, Jan 2026).

## 5. Build transcript-reading tooling
- Build tooling to read transcripts across many trials. For a failure it shows whether the agent erred or the grader rejected a valid answer (Anthropic evals, Jan 2026). The weekly reading habit: evals.md, section 9. Tuning a QA agent from its logs: harness-and-loop.md, section 2.

## 6. Agents as monitors
- "Superfan" Claudes: one Slack channel per component watching telemetry, next to classic alerts (Anthropic source control, Oct 2026).

## 7. Drift and SRE practice (vendor view)
- Record quality distributions at launch as a baseline; alert when they leave bounds (MLflow, May 2026, vendor).
- Four production metrics: faithfulness, completeness, sufficiency, drift (MLflow, May 2026, vendor).
- SLOs for latency and error rate; health checks per sub-agent; circuit breakers; audit logs as the main debugging tool (MLflow, May 2026, vendor).
- Shadow deployment: send a small share of traffic to the new version and compare before full rollout (MLflow, May 2026, vendor).
- Pin model, prompt, tool and config versions from day one (MLflow, May 2026, vendor).

## 8. Frameworks (Anthropic evals, Jan 2026, appendix)
- Harbor (containerised runs at scale), Braintrust (offline evals + production observability), LangSmith, Langfuse (self-hosted), Arize Phoenix / AX. Many teams start with simple scripts. The framework is only as good as the tasks and graders.

## 9. Watch for feedback-loop decay
- Feed low-quality results back into new test cases, prompt changes or component review. Without the loop the agent degrades until a user escalation forces a postmortem (MLflow, May 2026, vendor).
- Monitor error channels: support, social, in-product metrics, interviews (PAIR, 2019/2021, older).

## 10. Scheduled eval runs as a drift alarm
Added 2026-11-16. No dedicated in-window source on agent observability was found; these rules come from eval and cost posts.
- Run the regression dataset on a schedule (cron, Cloud Scheduler or a CI job) and write each result file to a persistent place. A nightly run catches drift from model updates, changed data in the agent's tools, shifted dependencies, and the model vendor's quiet upgrades (Google hill-climbing evals, Oct 2026).
- A result file nobody reads is not an alert. Wrap the run in a script that compares the new mean with a baseline (the previous run or a committed known-good) and exits non-zero when the drop passes a threshold. The scheduler turns the non-zero exit into the alert. The post's demo used a threshold of 0.1 on a 1-to-5 score (Google hill-climbing evals, Oct 2026).
- Keep the full result file from before and after each change, so a regression found three weeks later can be traced to the case that moved (Google hill-climbing evals, Oct 2026). Eval side: evals.md §15.
- Watch the grader as well as the agent: alert when a grader breaks or its verdicts shift after a model change (Anthropic safety evals, Nov 2026). Detail: evals.md §11.

## 11. Mine traces with a signal you can check in code
Added 2026-11-16.
- Manual review cannot cover millions of sessions. Pick a signal derivable from the data and cross-check it against a system of record. Google used inline `TODO(bug/...)` comments: each one an agent met was checked against the bug's status and the user's prompt, which separated valid work from wasted detours (Google agent distraction, Nov 2026).
- Measure the cost of a behaviour with controls, not raw averages. Google controlled for developer, codebase complexity, task type, model tier, files read, prompt length and the step where the cue appeared (Google agent distraction, Nov 2026). Result numbers: context-and-cost.md §12.
- The analysis ran on distributed traces and used per-session steps, tokens, wait time and number of files read. Keep those fields in your traces (Google agent distraction, Nov 2026).
- Send agent traces and thinking-token counts to your log store and warehouse so you can see which tasks drive spend and catch truncation or retries that inflate it (Google cost per task, Nov 2026).

## 12. Replay hooks, event status, spend reports
Added 2026-11-16.
- Record timestamps on important events so a production case can be replayed later as a targeted eval. This helps where internal systems are hard to replay (Anthropic fold subagents, Oct 2026).
- For background agents, track a status per inbox event and mark the event done when its run finishes (Anthropic always-on agents, Nov 2026). Design: harness-and-loop.md §10.
- Count consecutive tool-calling steps that give the user nothing to read. It is the trigger Anthropic suggests for a progress reminder (Claude Fable 5.2 prompting guide, read 2026-11-16, official doc). Detail: prompts-and-models.md §7.
- Spend by model, workspace, API key and user: Anthropic's Usage and Cost Analytics API, in beta since Oct 29, 2026 (Claude release notes, Oct 2026). Detail: context-and-cost.md §11.

## 13. Trace a multi-agent run without reading its conversations (added 2026-11-30)
Added 2026-11-30. The source is older than the 30-day window; no in-window source covers trace debugging for multi-agent runs (see SKILL.md, "Known gaps"). No OpenTelemetry agent-span convention was read.
- Runs are not repeatable, so debugging needs full production tracing. Watch decision patterns and how agents talk to each other, so you do not have to read the content of single conversations (Anthropic multi-agent research, Jun 2025). Retention and masking: `memory-and-privacy.md` §G.
- Log each subagent run with its brief, tool calls, token count and result reference, so a bad answer can be traced to the delegation that caused it (this skill's own advice, not source-backed; the brief fields come from `harness-and-loop.md` §13).

## Do / Don't
- DO keep an append-only event log per session.
- DO log terse, greppable lines; detail to files.
- DO measure tokens, latency and error rate per task.
- DO sample transcripts weekly and triage feedback daily.
- DO run the regression set nightly and alert on a drop past a set threshold (§10).
- DO keep steps, tokens, wait time and files read per session in your traces (§11).
- DO record timestamps on key events so cases can be replayed (§12).
- DON'T store the only copy of a session inside a container.
- DON'T defer observability until after the demo (MLflow, May 2026, vendor).
- DON'T count a saved result file as an alert (§10).
