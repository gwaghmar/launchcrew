# UX patterns for AI and agents

How the product should look and behave to the user. Sources here are weaker than the Anthropic posts: two 2026 blogs (vendor, single blogger) and Google PAIR (2019/2021, pre-agent). Rules below are ranked by how many sources agree. Source tags are in references/sources.md.

See also references/chat-interface.md for the full chat screen guide (anatomy, message states, streaming, when not to use chat).

## 1. Graduated control, not an on/off switch (all three agree)
- PAIR levels: none (user picks), partial (system suggests, user picks), full (system decides, user can take back control). Start low, raise in small steps, let the user dial it (PAIR, 2019/2021, older).
- Mabellini spectrum: Suggest, Draft, Act with approval, Act within boundaries, Act autonomously. Per workflow or per step (Mabellini, May 2026, blogger).
- Progressive delegation: new user approves every edit; experienced user auto-approves all but prod deploys. Persist it per user (Zylos, May 2026, vendor).
- Never automate without user control in high-stakes situations (PAIR, 2019/2021, older).
- Write boundaries as plain rules the user can see: "never spend over EUR 200 without approval", "draft external emails, never send" (Mabellini, May 2026, blogger). The code gate behind them: guardrails-and-permissions.md.

## 2. Review before irreversible action (all three agree)
- Approval gate: pause before an irreversible or sensitive step; show what, why, consequences; wait for an explicit OK. Make it durable so it survives refresh and restart (Zylos, May 2026, vendor).
- Preview before commitment for email, payment, booking, deletion. The preview must not become a form the user re-authors (Mabellini, May 2026, blogger).
- Scale confirmation to consequence: a one-line note for low risk, a rich preview for high risk. "Are you sure?" at the last second is too late (Mabellini, May 2026, blogger).
- Let users review, approve, override, undo (PAIR, 2019/2021, older).
- Approval requests that carry context (done so far, this step, what comes next) get faster decisions than bare approve/deny (Zylos, May 2026, vendor).

## 3. Show the plan before multi-step work
- Plan-and-execute: a step list before work starts; the user can approve, edit or remove steps. Highest payoff when a task runs over 30 seconds (Zylos, May 2026, vendor).
- A plan is an interface object, not a streamed "thinking" paragraph. It shows goal, steps, which need external access, which are reversible, where it pauses (Mabellini, May 2026, blogger).

## 4. Activity panel separate from chat, with progressive disclosure
- Thread = clarification and feedback. Panel = persistent log of tool calls, subtasks, progress, approvals. Mixing them overloads and kills audit (Zylos, May 2026, vendor).
- Three levels: collapsed step status ("3 of 7 done"); expand a step to see tool calls; expand a call to see raw request and response (Zylos, May 2026, vendor).
- Log meaningful events ("compared three suppliers", "changed 12 records"), not raw API calls (Mabellini, May 2026, blogger).
- Explain for understanding, not completeness; keep deep explanations out of the active flow (PAIR, 2019/2021, older).
- Conflict: Zylos and Mabellini want rich visibility; PAIR warns against over-explaining in flow. Reconcile with summary by default, detail on demand.
- Chat does not scale to tens of steps; use a canvas or workflow view (Zylos, May 2026, vendor).
- Baseline for a mature agent app: live tool visibility, step-level pause/edit/skip, progress signals, approval gates for risky actions (Zylos, May 2026, vendor).

## 5. No fake-precise confidence (all three agree)
- Do not show numeric confidence without context or where it does not change the decision. Prefer categories with an action per bucket, or an N-best list (PAIR, 2019/2021, older).
- State uncertainty as an actionable sentence: "I found two accounts with this name. Choose one before I update." (Mabellini, May 2026, blogger).
- Binary high/low beat percentages in usability tests (Zylos, May 2026, vendor; unchecked claim).
- Show sources: chat-interface.md, section 7.

## 6. Errors: what, why, next (all three agree)
- Every error = what happened, best-known cause, concrete next step. Never "something went wrong" (Zylos, May 2026, vendor).
- On failure give awareness, next step, how; offer an alternative; route to a human when stakes are high. "Make failure safe, boring, and a natural part of the product." (PAIR, 2019/2021, older).
- Tag each step by reversibility (fully, partly, irreversible, unknown) and offer specific recovery: restore values, cancel the event, draft a correction (Mabellini, May 2026, blogger).
- Handoff to a human carries a packet: goal, what was understood, what was tried, evidence, actions done, blockers, next decision (Mabellini, May 2026, blogger).
- Chat error types: chat-interface.md, section 3. Limit, outage and partial-job messages: app-behavior.md, section 3.

## 7. Set expectations honestly, early
- Opening message says what it can and cannot do in a few lines, tailored to the page; never "ask me anything" (NN/g chatbots, Apr 2026).
- Say what it can and cannot do, benefit over technology, no "AI magic". Flagging possible error lowers trust in one answer but raises long-term reliance (PAIR, 2019/2021, older).
- Message template: "This is {feature}, it helps you by {benefits}. Right now it cannot {limitations}. You can help it by {actions}." (PAIR, 2019/2021, older).
- Show operating context: project, connected systems, policies, files, date range, so the user fixes the cause ("it used the Q1 price list") (Mabellini, May 2026, blogger).
- Using "I" implies near-perfect understanding (PAIR, 2019/2021, older). The "this is AI, not a human" notice: memory-and-privacy.md, section D.

## 8. Feedback must visibly do something
- Ladder: "Thanks" (weak) to "Your next recommendation won't include hills" to "Updated. Take a look" (strong). Promise only what you can deliver on time (PAIR, 2019/2021, older).
- Do not just thank users; tell them how the feedback will help them (PAIR, 2019/2021, older).
- Thumbs up/down options should be exclusive and exhaustive (PAIR, 2019/2021, older).

## 9. Notify on exceptions, not activity
- Notify for: approval needed, meaningful exception, constraint hit, goal complete, deviation from plan. Everything else goes to the log (Mabellini, May 2026, blogger).

## 10. Resumable interrupts
- Interrupt mid-task, resume where it left off. Needs durable execution. Apps that skipped this lost users; "approve-all or abort-all" is a failure mode (Zylos, May 2026, vendor).

## 11. Generated UI: use your own components
- Static: agent picks from a typed component library and fills data. Declarative: agent returns JSON (A2UI style) rendered by your components from a pre-approved catalog. Open-ended: agent ships a whole surface; needs sandboxing; most teams avoid it (Zylos, May 2026, vendor).
- Anchor on familiarity; novel "magic" metaphors hurt trust (PAIR, 2019/2021, older). Both agree: generated UI should still use known components.

## 12. Use AI only where it adds value
- Prefer rules when predictability, full transparency or "do not automate this" matter. Automate the boring or dangerous; augment what people enjoy or own (PAIR, 2019/2021, older).
- Precision for high stakes (only confident outputs), recall for low stakes (PAIR, 2019/2021, older).
- Write trigger rules: "If [metric] for [feature] goes above/below [threshold], we will [action]." (PAIR, 2019/2021, older).

## Six-layer check for any agent workflow (Mabellini, May 2026, blogger)
Intent, Plan, Authority, Evidence, Control, Recovery. A missing layer demos well and breaks in real use. At any moment the user should answer: What is it doing? Why? What next? How do I stop it?

## Do / Don't
- DO show interpreted intent and a plan before acting.
- DO gate irreversible actions with a durable, contextual approval.
- DO keep an activity panel apart from chat, summary first.
- DO state uncertainty in words and link sources.
- DO write 3-part errors and specific recovery.
- DO start at low autonomy and widen per user.
- DON'T ship a chat box plus spinner for a multi-step agent.
- DON'T show percentages as the main confidence signal.
- DON'T notify on every step.
- DON'T move UI the user has muscle memory for.
