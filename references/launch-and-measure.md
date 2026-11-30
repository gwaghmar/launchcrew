# Launch and measure: first use, safe shipping, rollback, product metrics

Four sources: NN/g (research firm, user study of site chatbots), Google Cloud blog (official), Databricks docs (official, Beta feature), Mixpanel (analytics vendor; sells the tools it describes). Source tags are in references/sources.md.

## 1. First use (NN/g chatbots, Apr 2026)
Study of real users on public site chatbots (Home Depot, Redfin, Williams Sonoma, Turo, Amazon Rufus and others). It is a small qualitative study. Several points rest on one or two users, so treat them as hints.
- One chatbot, one entry point. Do not run an AI bot beside an older chat bot with unclear roles. One bot that names itself, handles what it can and escalates to a human beats several. (NN/g chatbots, Apr 2026)
- Keep it reachable on every page of the journey. A bot that vanishes (for example at checkout or on a listing page) stops being used. (NN/g chatbots, Apr 2026)
- Opening message: ux-patterns.md, section 7.
- Say when it knows what the user is looking at or what they browsed earlier. Users do not assume it. Show it with a suggested question that names the current item. (NN/g chatbots, Apr 2026)
- Example prompts are buttons, not text. Show them at the start AND after each answer, updated to the conversation. (NN/g chatbots, Apr 2026)
- Never repeat a follow-up question the user ignored or declined. It feels pushy. Prefer multiple-choice buttons to questions in the answer text. (NN/g chatbots, Apr 2026)
- Show images for products, parts and how-to steps, not only names and links. (NN/g chatbots, Apr 2026)
- Keep chats short: expandable details that open in place and collapse again, not a new message at the bottom that pushes the list away. (NN/g chatbots, Apr 2026)
- Let users resize the window, save or share useful answers (recipes, guides, comparisons), and consider voice input. Voice input came from one participant and is also an access need. (NN/g chatbots, Apr 2026)
- Scroll position for long answers: chat-interface.md, section 4.

## 2. Shipping a change safely (Google Cloud CE, Feb 2026)
- Two modes. Discovery (the lab): try prompts, tools and models on 1 to 10 inputs, by feel; the aim is to raise the ceiling. Defense (the factory): 50 to 10,000 inputs, automatic evaluators, no humans in the loop; the aim is to protect the floor. Most teams stay in discovery and ship by "vibe check". (Google Cloud CE, Feb 2026)
- Why vibe checks fail: a prompt that works 99% today can work 92% tomorrow. A small prompt or data-format change can break dozens of untested cases. (Google Cloud CE, Feb 2026)
- Pipeline (the post uses Cloud Run and Cloud Build; the shape works anywhere): build; deploy a shadow revision with no live traffic; run the eval against it; gate; promote only if it passes. (Google Cloud CE, Feb 2026)
- Shadow revision: the new version runs next to the live one with 0% of user traffic, and only the eval pipeline calls it. Same network, secrets and latency as production, no user risk. Tag it with the git commit short hash. Move traffic to it only after the eval passes, in steps if you like. (Google Cloud CE, Feb 2026)
- Eval gate: fail the build if a metric is under its threshold. Example from the post: grounding score under 0.85. The failed build blocks the PR, the merge and the release. (Google Cloud CE, Feb 2026)
- Dataset: columns `prompt`, `reference` (optional ideal answer), `reference_trajectory` (optional expected tool use), `session_inputs`. Version it like source code. After the run add `response` and `intermediate_events` (every tool call and result). (Google Cloud CE, Feb 2026)
- Run the eval in parallel against the shadow URL, with a cap (the post used 10 at once) so you do not overload your own service or hit rate limits. 500 examples at 15 s each, one by one, is 2 hours. (Google Cloud CE, Feb 2026)
- Fetch the live tool definitions from a `/agent-info` endpoint at eval time. Do not copy them into the test suite, or they drift. (Google Cloud CE, Feb 2026)
- Grader types: evals.md, section 5. Google adds one useful idea: an adaptive rubric, with criteria made per prompt and pass/fail with reasons. (Google Cloud CE, Feb 2026) Separate judge: harness-and-loop.md, section 2.
- Keep two kinds of traces: reasoning trace (what the agent thought and which tools it called) and system trace (OpenTelemetry: services, latency, status codes). Reasoning looks right but the result is wrong? Check the system trace (for example a tool timeout that led to a made-up answer). (Google Cloud CE, Feb 2026)
- Conflict: the post also scores tool trajectory (exact order, in-order, any-order, precision, recall) against a reference. Core rule 1 says do not grade a fixed tool-call order. Follow Anthropic: use trajectory precision and recall as a diagnostic, not a pass/fail gate. Gate on outcomes and grounding.
- Note: Google's gate numbers (0.85) are examples. Pick your own from baseline runs (evals.md). (skill's own note, not source-backed)

## 3. Prompt versions and rollback (Databricks Prompt Registry, docs updated 15 Sep 2026, BETA)
- Beta feature: the API can change. Pin the MLflow version (`mlflow[databricks]>=3.1.0`) and wrap it in your own small layer. (Databricks Prompt Registry, Sep 2026)
- Model: prompts are named items in Unity Catalog. Versions are immutable snapshots with auto-numbers and a commit message. Aliases (such as `production`, `staging`) are mutable pointers to a version. Tags hang on versions. (Databricks Prompt Registry, Sep 2026)
- Load by alias in the app: `prompts:/catalog.schema.name@production`. To ship, point the alias at a new version. To roll back, point it back at the old one. No code deploy. (Databricks Prompt Registry, Sep 2026)
- `set_prompt_alias` moves the pointer. Deleting an alias keeps the versions. (Databricks Prompt Registry, Sep 2026)
- Use cases named in the docs: A/B tests and gradual rollouts through aliases; non-engineers edit prompts in the UI; access control and audit through Unity Catalog; links from prompts to experiments and eval results. (Databricks Prompt Registry, Sep 2026)
- Without Databricks, the same pattern is any store with immutable versions plus a movable pointer. (skill's own inference, not source-backed)
- Link to the skill: checklist item F4 (versions pinned and logged on every run). Run the eval gate BEFORE moving the alias. Easy edits by non-engineers make the gate more important, not less. (skill's own inference, not source-backed)

## 4. AI product metrics (Mixpanel, Apr 2026, edited Oct 2026; vendor)
- Old metrics mislead for AI: outputs vary; models drift slowly (goal achievement falls, override rises, retention softens later); and high engagement can mean failure (five follow-up prompts to get one result). (Mixpanel, Apr 2026)
- Two layers, connected: model behaviour (latency, error rate, output acceptance rate, safety/refusal rate, token efficiency) and user behaviour (retention after AI use, follow-up action rate, task completion, feature reuse, correction rate). Model layer first after launch. User layer is the ongoing value test. Connect them or you cannot tell if a retention drop is model, prompt or UI. (Mixpanel, Apr 2026)
- Track both model events (generation, error, refusal) and user responses (accept, edit, dismiss, retry). (Mixpanel, Apr 2026)
- Baseline metrics: number of users submitting prompts; accuracy and response quality (LLM judge against a rubric); retention impact. (Mixpanel, Apr 2026)
- Override rate from day one: how often users edit, dismiss or re-prompt after an answer. Use three output states: accepted, edited, rejected. Watch the ratio over time. It often shows drift before retention or revenue move. (Mixpanel, Apr 2026)
- Override rate is the transcript-reading habit (evals.md, section 9) at scale. (Mixpanel, Apr 2026)
- Fit with the skill: run both. Evals are the gate (rule 2). Override rate is the alarm in production (observability.md). Do not drop evals because a dashboard looks fine. (skill's own merge, not source-backed)
- Falling engagement can mean efficiency, not loss. Judge it with task completion and retention, not session counts. (Mixpanel, Apr 2026)
- Any analytics tool with events and cohorts can do this. (skill's own note, not source-backed)

## Do / Don't
DO
- Give the bot one front door and example prompts as buttons that update after each answer.
- Build an automatic gate: dataset, eval against a no-traffic revision, threshold, then promote.
- Version the eval dataset like code. Fetch live tool schemas at eval time.
- Version prompts. Ship and roll back by moving an alias. Log the version on every run.
- Track accepted / edited / rejected and retry rate from day one, next to latency, error and refusal rate.
DON'T
- Don't ship a prompt tweak after a few friendly tries.
- Don't edit the live prompt in place with no version.
- Don't run two bots that overlap.
- Don't treat high engagement as success without task completion.
- Don't gate on a fixed tool-call order.
- Don't build on a Beta registry API without pinning the version.
