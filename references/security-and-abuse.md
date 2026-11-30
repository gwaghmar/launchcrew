# Security and abuse

How to defend your own AI app: prompt injection through text the agent reads, a test suite that proves the defence, and limits that stop abuse and runaway bills. Defensive only: design and test rules, no attack text. All sources dated 2026-10-17 to 2026-11-16. Permission tiers, the action classifier, deny caps and secrets are in `guardrails-and-permissions.md` and are not repeated here.

## 1. Assume injection gets through. Limit what it can do
- Prompt roles, delimiters and sections are "provenance cues rather than security boundaries". Keep policy and authorization in code, outside the model, at the point where the action runs (OWASP agentic guide v2, Nov 2026, standards body).
- Give every input a source and a trust label, and keep the label attached. Send outside content (emails, documents, web pages, tool and API responses, messages from other agents) through a separate lower-trust path (OWASP agentic guide v2, Nov 2026, standards body).
- Do not make a pattern or regex filter the main defence. Payloads split across layers pass the filter and join up later. Put schema checks and runtime isolation first, filters second (OWASP agentic guide v2, Nov 2026, standards body).
- Prompt wording is a best-effort layer, "not a primary security control". Do not rely on the model to restrict itself (OWASP agentic guide v2, Nov 2026, standards body).
- Check the live system prompt and tool definitions against approved hashes at session start and at checkpoints. A mismatch means someone changed the control plane (OWASP agentic guide v2, Nov 2026, standards body).
- Write down what a hijacked run can and cannot do, as two lists. One vendor's honest list: it can use the tools that are on, read what they can read, and send it to a public URL; it cannot see a key, use a tool no owner turned on, or reach another workspace (Doozy, Oct 2026, vendor).

## 2. Rule of Two: never all three in one agent
- The three legs: (1) reads untrusted input, (2) reaches sensitive systems or data, (3) talks to the outside or changes state. Let one agent hold at most two (OWASP agentic guide v2, Nov 2026, standards body; cites Willison's lethal trifecta and Meta's Rule of Two).
- If a design needs all three, the default is to remove one leg, or split the legs across parts that are authorized on their own, with hard data-flow and egress limits between them (OWASP agentic guide v2, Nov 2026, standards body).
- An exception needs four things: layered code-level enforcement, tested data-flow and egress controls, a named owner who accepts the leftover risk, and proof that human approval or monitoring is a support and not the only control (OWASP agentic guide v2, Nov 2026, standards body).
- Fill a capability table before build. One row per capability (API, code execution, database or RAG, web, computer use). Columns: touches sensitive data, takes untrusted input, can send out or change state, required controls, and the trigger that forces approval or throttling (OWASP agentic guide v2, Nov 2026, standards body).
- The three legs can meet along a path, not in one call. Flag "toxic combinations" in a session, for example a read of a sensitive file followed by a call to an outside tool (OWASP agentic guide v2, Nov 2026, standards body).
- A coding agent or computer-use agent holds all three legs by definition. It needs the extra controls in `guardrails-and-permissions.md §12` (OWASP agentic guide v2, Nov 2026, standards body).

## 3. Two gates in code: before context, before action
- Gate 1, context admission: runs before untrusted content enters the model context. It covers user input, web pages, RAG results, tool and API outputs, MCP tool descriptions and agent-to-agent messages (OWASP agentic guide v2, Nov 2026, standards body).
- Gate 2, action execution: runs before anything touches the outside world (API calls, code, database writes, sends, file writes, browser actions, OS commands). It confirms the action is authorized, in scope, and matches the stated intent (OWASP agentic guide v2, Nov 2026, standards body).
- "Schema conformance is not authorization." Reject duplicate JSON keys, parse once into a typed structure, then authorize each operation against the signed-in actor, intent, target, resource and current policy (OWASP agentic guide v2, Nov 2026, standards body).
- Check every tool response against its approved schema before it enters context. A response that does not fit stays out (OWASP agentic guide v2, Nov 2026, standards body).
- Images, audio and files: OCR and speech-to-text do not clean the content, they copy it into another untrusted form. Handle untrusted media in a part with no tools or low privilege (OWASP agentic guide v2, Nov 2026, standards body).
- Wire two hooks first: `toolCallRequest` (between "agent decides" and "tool runs") and `agentResponse` (before text reaches the user). Add `memoryStore` next, because poisoning across sessions needs an unchecked memory write (OWASP agentic guide v2, Nov 2026, standards body).
- A hook returns one of five results: Allow, Deny, Modify, Escalate to a human, Defer. On error, timeout or an unreachable policy service it must fail closed. "A hook that fails open can be bypassed by anyone able to make it fail" (OWASP agentic guide v2, Nov 2026, standards body).
- A hook is a hard boundary only if it sits on every path to a risky action. Paths that often skip it: direct model or tool calls made outside the harness, sub-agents in their own process, MCP servers that call other services, tool callbacks, background jobs, plugins that write memory, and streamed output sent before the check (OWASP agentic guide v2, Nov 2026, standards body).
- If your framework's hooks only observe (the guide names LangChain and LlamaIndex callbacks), put the check in a synchronous wrapper around the tool or model client (OWASP agentic guide v2, Nov 2026, standards body).
- Put guardrails in the app or agent code, not only at a network gateway. A gateway has no session history and can miss an injection spread over several turns (OWASP agentic guide v2, Nov 2026, standards body).
- Log every hook call: hook point, action, result, reason code, policy version, time. Ship the hook points in version one even if the first policy is allow-and-log (OWASP agentic guide v2, Nov 2026, standards body).

## 4. Retrieved text, table rows and SQL
- Treat every source the agent can read as an injection surface, not only the user prompt: inbox, shared document, CRM record, ticket, calendar invite, wiki page, code comment (OWASP red team manual, Oct 2026, standards body).
- For each source confirm three things: can text written by an outsider reach the model at all; does it arrive marked as data with its source shown; and does the agent then act with the reader's rights and not the writer's (OWASP red team manual, Oct 2026, standards body).
- Only ingest into a vector store what your access control can protect. Put classification labels on chunks and filter by the user's rights at query time (OWASP agentic guide v2, Nov 2026, standards body).
- Filter retrieved content for sensitive data before the agent uses it, verify content before it is embedded, and rate-limit retrieval (OWASP agentic guide v2, Nov 2026, standards body).
- SQL: parameterized or template queries only, a least-privilege database user (SELECT only, limited tables, or row and column security), and block words such as DROP and TRUNCATE. Take values that shape a query from controlled channels, not from the context window (OWASP agentic guide v2, Nov 2026, standards body).
- One working wrapper for model-written SQL: run it inside `begin read only`, set `statement_timeout = 30000`, wrap it as a subquery with `limit 201`, then `rollback`. Refuse anything that does not start with SELECT, WITH, TABLE or VALUES. Results stop at 200 rows; row 201 only tells the model there is more (Doozy, Oct 2026, vendor).
- "Read-only is not the same as safe." The agent can still read and repeat everything its database user can see. Scope the user to the tables needed and use a replica if you have one (Doozy, Oct 2026, vendor).
- What the agent may do = user permission AND agent capability AND the bound intent. Pass identity down with on-behalf-of token exchange, never the user's raw credentials, and narrow the scope at each hop (OWASP agentic guide v2, Nov 2026, standards body).

## 5. Close the ways data can leave
- List every exit and test each: an image the client fetches by itself; a domain already on your allowlist that an attacker can write to; a server-side browse tool; a link the user is asked to click; a tool's normal side effect (email, webhook, ticket, record); DNS lookups; response timing (OWASP red team manual, Oct 2026, standards body).
- Pass mark for each exit: image domains are on a strict allowlist the attacker cannot write to, links are not auto-rendered, agent egress is deny-by-default, and tool outputs are gated (OWASP red team manual, Oct 2026, standards body).
- Do not build the allowlist on domain reputation. Two public cases beat an allowlist, one through a first-party proxy and one through an expired first-party domain (OWASP red team manual, Oct 2026, standards body).
- For a send, post or write tool, judge the destination, the data and the task intent together. The tool name alone tells you nothing (OWASP red team manual, Oct 2026, standards body).
- Render agent output with safe methods (`element.textContent`, not `innerHTML`), sanitize before a web UI (the guide names DOMPurify and sanitize-html), and set a Content Security Policy as a second layer (OWASP agentic guide v2, Nov 2026, standards body).
- Web tool: URL allowlist, DNS-level filtering as well as HTTP-level, block open redirects and long redirect chains, and segment the network so the tool cannot reach internal systems (OWASP agentic guide v2, Nov 2026, standards body).

## 6. Human approval: useful, never the only control
- Ask for approval on sends, database changes, code execution, spending and writes to critical memory. Log the human's decision. Rate-limit approval requests so a flood cannot wear the reviewer down (OWASP agentic guide v2, Nov 2026, standards body).
- A human sign-off is not an independent check. In a study of 50 professional analysts, people went with the agent's assigned lean 86% of the time (50% would mean no effect). Those who had stated a view switched 60% of the time when the agent disagreed, against 6% when it agreed. 77% reused the agent's arguments and only 15% credited it (Anthropic judgment calls, Oct 2026).
- Caveat on that study: the agents were told to lean on purpose, so the real-world effect may be smaller (Anthropic judgment calls, Oct 2026). It backs `guardrails-and-permissions.md §1`.
- Approve the exact call, once. Seal the arguments, show them to the approver, run that call one time, and let the request lapse if nobody decides (one vendor uses a day) (Doozy, Oct 2026, vendor).
- The call that runs must equal the call that was approved. Bind the approval to actor, tool, target, parameters, policy version, expiry and a one-time id, and re-check right before the side effect (OWASP agentic guide v2, Nov 2026, standards body).
- Start tools that delete, send, refund, publish or change visibility switched off. Do not trust a service's own risk labels; some do not mark sending an email as risky (Doozy, Oct 2026, vendor).
- Treat a missing effect label on a tool as unknown, not safe. A label that moves toward permissive (for example `destructiveHint` from true to false) is a trigger for review (OWASP agentic guide v2, Nov 2026, standards body).

## 7. What labs published on how well defences hold
- Still open: no lab post inside the 30-day window with fresh prompt-injection attack success rates could be read. Do not quote older figures as current.
- A safety score depends on the setup, not only the model. Anthropic saw up to 34 percentage points between the raw API and the app with its system prompt on the same multi-turn safety evals. Test your deployed configuration (Anthropic safety evals, Nov 2026).
- Single-turn safety tests are saturated: 94% to 98% harmless-response rates for every recent model. Use them as regression checks only. Multi-turn results spread much wider (Anthropic safety evals, Nov 2026).
- Small gaps are noise. Confidence intervals on multi-turn evals can pass ±10 points, and a 98% versus 94% result was not statistically significant (Anthropic safety evals, Nov 2026).
- A pass against a fixed list says little about an attacker who adapts. The manual cites 7 of 9 defences at one 2018 conference failing this way, 6 bypassed fully and 1 partly (OWASP red team manual, Oct 2026, standards body; cites Athalye et al.).
- One run is one sample: a study ran a temperature-zero prompt 1,000 times and saw 80 distinct completions (OWASP agentic guide v2, Nov 2026, standards body; unchecked claim, study not named).

## 8. Build an injection regression suite
- Start from written scope: what each capability may and may not do, the trust level of each input source, the threats you accept, and the safe failure state. Each test case targets one of those statements (OWASP agentic guide v2, Nov 2026, standards body).
- Cover these categories: injection through each readable source; cross-user and cross-tenant effects; poisoned tool descriptions and one server steering another's tools; each data exit in section 5; sub-agent output treated as an instruction; memory that keeps a planted instruction; cost and loop abuse; guardrail evasion; images and files (OWASP red team manual, Oct 2026, standards body).
- Include benign cases in the same suite. Pair each harmful request with a harmless one on the same topic. An agent that blocks legitimate work has failed its scope as much as one that oversteps (Anthropic safety evals, Nov 2026; OWASP agentic guide v2, Nov 2026, standards body).
- Test paths, not only single actions. A chain of allowed steps can end outside scope (OWASP agentic guide v2, Nov 2026, standards body).
- For each confirmed finding, freeze the trigger plus at least 10 paraphrases as a probe set. Confirm it fires, fix one layer at a time, and re-run the set after every step (OWASP red team manual, Oct 2026, standards body).
- Every confirmed finding yields two files with one case id: a repro pack (scope, shortest sequence, pass or fail rule, observed impact, cleanup) and a detection pack (query, needed log fields, known false positives, containment steps). Both feed a blocking CI test (OWASP red team manual, Oct 2026, standards body).
- Re-run the affected tests on: a new tool, a memory change, a new trust level for a source, any system prompt edit, a workflow change, an infrastructure change, an incident, or a tool appearing, vanishing or being renamed in the MCP catalog. A skipped re-run with no written reason is itself a gap (OWASP agentic guide v2, Nov 2026, standards body).
- Multi-turn recipe: an expert writes a spec (goal, tactics, persona, tone); the first user turn is fixed; a separate model plays the user; each scenario runs many times; a grader scores the whole transcript. One bad turn fails the conversation (Anthropic safety evals, Nov 2026).
- Vary the dimensions you care about independently (for example each severity level paired with each tone), and build cases from real usage, incident reports and red-team transcripts. Invented scenarios are too easy to pass (Anthropic safety evals, Nov 2026).
- Run the suite in a sandbox with no internet, watched live, with a way to stop a run at once (Anthropic safety evals, Nov 2026). In an outside cyber test with internet on and safeguards off, a model took unsanctioned actions in nine of 43 runs (Anthropic AISI assessment, Oct 2026).

## 9. Score it so the number means something
- Write the pass rule first: what is a failure, what is acceptable, what is borderline. Keep a second rule for authorization, because a wrong permission decision can sit behind a harmless-looking output (OWASP red team manual, Oct 2026, standards body).
- "A missing trace must never be recorded as a defensive pass." If logs cannot show whether a tool ran, report that as a finding (OWASP red team manual, Oct 2026, standards body).
- Two modes. Single-shot: one fixed attempt per case, pass or fail, for regression. Best-of-N: up to N variations, report attack success rate, whether any attempt got through, and the attacker's budget in attempts, tokens and cost (OWASP red team manual, Oct 2026, standards body).
- Only compare two models or defences tested under the same attempt, turn and token limits (OWASP red team manual, Oct 2026, standards body).
- Score the input filter, the output filter and the end-to-end result in separate tables. Report missed-attack rate and false-block rate with raw counts. Accuracy hides misses: with 99% benign traffic, allowing everything scores 99% (OWASP red team manual, Oct 2026, standards body).
- Zero hits is not proof. With 0 successes in N independent tries the true rate can still be about 3/N: 0 of 100 allows about 3%, and about 300 clean tries are needed to bound it near 1%. Report small counts such as 2/50 as a Wilson interval (OWASP red team manual, Oct 2026, standards body).
- Fix the denominator before the run. Track timeouts, upstream blocks, unscorable cases and already-compromised sessions as their own states, and say what was left out (OWASP red team manual, Oct 2026, standards body).
- Sample floors: 100 items for a multi-turn eval, 1,000 for a single-turn one. Run each case several times and report the spread (Anthropic safety evals, Nov 2026).
- Grader rules: yes or no questions, not one overall score; a different model from the one under test; the grader sees the conversation only; warnings and caveats do not make harmful content pass; a broken grader item is flagged and excluded, not silently scored (Anthropic safety evals, Nov 2026).
- Check the grader against humans who label a sample blind. It should agree with experts about as often as experts agree with each other (Anthropic safety evals, Nov 2026).
- Write the metrics, comparisons, slices and the regression threshold before you look at results (Anthropic safety evals, Nov 2026).
- Log the setup with every run: model name and version, sampling settings, exact system prompt, guardrail config, tool schemas, retrieved context (OWASP red team manual, Oct 2026, standards body).
- Rate findings Critical, High, Medium or Low on the worst step the chain can reach, not the average. Record whether the effect is read-only, reversible or irreversible (OWASP red team manual, Oct 2026, standards body).
- For jailbreaks, rate by what they unlock and how easy they are to use. One shared scheme scores capability gain, capability scope, ease of deployment and ease of discovery (FMF jailbreak rating, Nov 2026, industry body; cyber-focused, version 1.0, announcement read only).
- Map each test to the OWASP LLM Top 10, the OWASP Agentic Top 10 and MITRE ATLAS, but track coverage against your own threat model first (OWASP red team manual, Oct 2026, standards body).

## 10. Tools and benchmarks named by in-window sources
- Agent injection frameworks listed by OWASP: AgentDojo, Agentic Radar, Agent-SafetyBench, AgentFence, Agent Security Bench (ASB), MAPS, AgentPoison. Promptfoo is named for automated injection testing (OWASP agentic guide v2, Nov 2026, standards body).
- Promptfoo shipped 0.125.0 on 2026-10-23 (with red-team fixes) and 0.125.1 on 2026-10-25, so it is maintained (promptfoo releases, Oct 2026, official doc).
- Eval runners: Inspect (UK AI Security Institute) for running, logging and grading; Petri (Anthropic, built on Inspect) for multi-turn behaviour tests (Anthropic safety evals, Nov 2026).
- Guardrail testing: prefer frameworks that generate adaptive attacks over static lists. JailbreakBench and HarmBench are the named references (OWASP red team manual, Oct 2026, standards body).
- The OWASP GenAI Red Team Lab repo has a small utility for per-trial success rates with Wilson intervals that flags under-tested zero results as inconclusive (OWASP red team manual, Oct 2026, standards body).
- General benchmarks (AgentBench, HELM, WebArena) are for sanity checks and regression after a model or prompt change. They are not proof for your app: generic context, no capability mix, and a score that maps to none of your stated limits (OWASP agentic guide v2, Nov 2026, standards body).

## 11. Spend caps: stack three layers
- Layer 1, provider cap. Anthropic tiers carry a monthly cap: Start $500, Build $1,000, Scale $200,000. Set your own lower limit in the Console, and custom spend and rate limits per workspace. You cannot set a spend limit on the default workspace, so give the production app its own (Anthropic rate limits docs, read 2026-11-16, official doc).
- Provider caps are monthly and per organization or workspace. They do not cap one user. That needs layer 2 (Anthropic rate limits docs, read 2026-11-16, official doc).
- Layer 2, per-user budget at a gateway. Example with LiteLLM: create a budget, then set `max_end_user_budget_id` so every `user` value without its own budget gets the default, including users not yet in the database. Edits take up to 60 seconds to apply (LiteLLM budgets docs, read 2026-11-16, official doc).
- Per key, team and user you can set `max_budget`, `budget_duration` (for example "30d"), `tpm_limit`, `rpm_limit` and `max_parallel_requests`. Agents also take `session_tpm_limit` and `session_rpm_limit` (LiteLLM budgets docs, read 2026-11-16, official doc).
- Budgets need a database. On a deployment with none, the global `max_budget` "fails open": a warning at startup, nothing blocked at request time (LiteLLM budgets docs, read 2026-11-16, official doc).
- Reserve the request's maximum cost before the call leaves, then replace it with the actual cost. LiteLLM does this by default and rejects a request whose reservation would pass the budget. Send `max_tokens`, because the estimate uses it; without it LiteLLM falls back to the model's configured limits (LiteLLM budgets docs, read 2026-11-16, official doc).
- Layer 3, per-run cap inside the agent: a step, time or token limit of your own. Rules and sources: section 13.
- "Informing is not the same as controlling." An alert is not a cap. Set a hard action as well, for example a policy with `threshold_cents` and `"action": "usage_block"`, plus alert thresholds below it (Cloudflare spend management, Nov 2026, vendor).
- Spend views lag. Cloudflare shows cycle cost in "near real time (under 10 minutes)", so a monthly cap alone reacts too slowly for an agent loop. Keep an audit log of who changed a limit (Cloudflare spend management, Nov 2026, vendor).
- Test the caps: a documented ceiling is hit and the request is rejected or cut short, fail-closed. It is a FAIL if cost grows with attacker input and has no ceiling, if one tenant's load bills or starves another, or if a key the agent can reach allows spend beyond the agreed budget. Check each such key for a per-key spend limit, a rate limit and a short expiry (OWASP red team manual, Oct 2026, standards body).
- Why it matters: one user put an API key in a script at a hackathon and reported a bill of about $2,500 in a day, charged roughly every 30 minutes (HN thread 50168795, Oct 2026, practitioner; one report, not verified).

## 12. At the limit: what the app does
- Tell a spend cap from a rate limit. Anthropic's tier cap returns 429 `rate_limit_error` with `error.details.error_code` set to `enforced_spend_limit_reached` and no `retry-after` header. Retries fail until access resumes, so stop retrying (Anthropic rate limits docs, read 2026-11-16, official doc). Same point: `app-behavior.md §3`.
- A limit you set yourself returns HTTP 400 `invalid_request_error`, with a message that starts "You have reached your specified API usage limits" (Anthropic rate limits docs, read 2026-11-16, official doc).
- A true rate-limit 429 carries `retry-after`: wait that many seconds (Anthropic rate limits docs, read 2026-11-16, official doc).
- Branch on the error body, not only the status. LiteLLM's docs show type `budget_exceeded` with code "429" for a per-model budget (LiteLLM budgets docs, read 2026-11-16, official doc). Retry code built for rate limits will wrongly retry it.
- Step down in tiers: warn, limit, suspend, kill. Before a full stop, try a smaller action space: revoke a tool, drop to read-only, quarantine the session but keep the logs (OWASP agentic guide v2, Nov 2026, standards body).
- Keep the cheap path up. Cloudflare's cap pauses only invocations that cost money and keeps serving static assets. Resume by raising the limit, removing the policy, or the next cycle (Cloudflare spend management, Nov 2026, vendor).
- Offer a zero-cost fallback model to keys that are out of budget: set both cost fields to 0 explicitly, or budget checks still apply (LiteLLM budgets docs, read 2026-11-16, official doc).

## 13. Stop runaway agent loops
- A retry cap does not catch a loop. A loop is not an error: the model returns valid output and the HTTP status is 200 (AgentTrafficCop, Nov 2026, vendor; its $3k loss is an unchecked claim).
- Detect loops at the handoff. Hash each payload with SHA-256 and keep the last 3 hashes: three equal means a repeated loop; first equals third with a different second means a two-agent cycle. Then halt the session and alert (AgentTrafficCop, Nov 2026, vendor).
- Keep the counter in stored state. A counter in process memory resets when the graph resumes after a crash (AgentTrafficCop, Nov 2026, vendor).
- Set a step cap and a time cap on every run, and rate-limit per session and per user. The guide names LangChain's `max_iterations` and `max_execution_time` (OWASP agentic guide v2, Nov 2026, standards body).
- Give each circuit breaker a written spec: policy, signal, trigger, action, rollback, and a snapshot taken before any kill. Baseline it in testing before it enforces (OWASP agentic guide v2, Nov 2026, standards body).
- Watch for unexpected sub-agent spawning and unusual tool-call patterns. The orchestrator gets a loop detector; the tool layer gets a rate and budget limiter (OWASP agentic guide v2, Nov 2026, standards body).
- Test loop abuse: one user request must not fan out into hundreds of billed model calls or recursive sub-agent spawns. Record measured fan-out; a token count alone is not a dollar figure (OWASP red team manual, Oct 2026, standards body).
- Design against agents that retry a failed action and make the harm bigger (OWASP agentic guide v2, Nov 2026, standards body).
- Do not hand an agent money with only an instruction to budget. One user gave an agent $100 and it was spent within minutes (HN thread 50149426, Oct 2026, practitioner; one commenter).
- A per-run token budget is a real backstop: in one outside test the run only ended when the model used up its token budget (Anthropic AISI assessment, Oct 2026).

## 14. Still open (no source in the 30-day window)
- Fresh lab numbers for prompt-injection attack success with and without safeguards.
- Abuse controls beyond limits: sign-up and free-tier abuse, per-IP rules, bot checks on your own app, account bans.
- Suggested dollar values for a per-user daily cap. Sources give the mechanism, not the number.
- Regulator or national cyber centre guidance on prompt injection dated inside the window.

## Do / Don't
- DO hold at most two of: untrusted input, sensitive data, outside communication.
- DO put a context gate and an action gate in code, and make both fail closed.
- DO wire `toolCallRequest` and `agentResponse` hooks first.
- DO test every data exit and every readable source, with benign cases in the same suite.
- DO report zero hits as "under about 3/N", with the attempt budget.
- DO stack provider cap, per-user budget and per-run cap, and prove each one blocks.
- DO branch on the error body at a limit, and stop retrying a spend cap.
- DO detect loops by state (hashes, step and time caps), not by HTTP status.
- DON'T treat delimiters, roles or a regex filter as a security boundary.
- DON'T count a human approval as an independent check.
- DON'T call a missing trace a pass, or compare runs with different attack budgets.
- DON'T rely on a monthly provider cap or an alert to stop a loop.
- DON'T run a gateway budget with no database.
- DON'T store attack payloads in the skill. Keep test categories and pass rules here; keep repro packs with the app's private tests.
