# App behaviour: how an AI app acts on screen

How the app should behave while it answers, when it warns the user, when the connection breaks, and when the AI service is down. Source tags are in references/sources.md. Official docs are undated but maintained; practitioner posts carry a month.

See also references/chat-interface.md for the chat screen itself: message states, caret, scroll rules, Stop placement and layout.

Study size note: NN/g tested 9 people on 8 site chatbots. Treat it as a hint, not proof.

## 1. Interactive answer states

### Before and during the answer
- Show the user's message at once and block a second submit. A duplicate run can double cost or repeat side effects. (AI UX Playground, Oct 2026)
- Track four states: `submitted` (sent, waiting), `streaming`, `ready`, `error`. Spinner on submitted. Stop on submitted and streaming. Input disabled unless `ready`. (Vercel AI SDK, official)
- Conflict: Setproduct (chat-interface.md, section 9) says do not lock the chat while streaming. The Vercel doc is official and covers this, so it wins: block a new send until `ready`. Users can still scroll, read and copy. If you do allow a send mid-stream, cancel the running stream first (LLM Best Practices, Oct 2026).
- Within 1 to 2 seconds, swap a bare spinner for plain steps such as "Searching 12 sources". Progress bars must track real work. (AI UX Playground, Oct 2026)
- Past about 10 seconds, show elapsed time and offer "notify me when done". For runs of minutes, say "may take a few minutes" and name the current step. (AI UX Playground, Oct 2026)
- Every run must end in a result, a retry or an explanation. A "thinking" state with no exit is the failure to design against. (AI UX Playground, Oct 2026)
- When the answer lands, collapse the steps into one line such as "Completed 2 steps". Raw tool logs are not the default view. (AI UX Playground, Oct 2026) Panel levels: ux-patterns.md, section 4.
- Reserve space for late items (citations, code blocks, tables) so the page does not jump. (AI UX Playground, Oct 2026)

### Stop
- Keep Stop visible the whole time. Test with screenshots at 1 s, 10 s and 60 s: each must say what is happening and offer Stop. (AI UX Playground, Oct 2026)
- Send turns into Stop while streaming. After the answer, Stop turns back into Send and Copy and Retry appear. No Copy or Share mid-stream. (AI UX Playground, Oct 2026) What a stopped reply keeps and offers: chat-interface.md, section 3 (Stopped).
- `stop()` aborts the fetch. `onFinish` gives `isAbort`, `isDisconnect`, `isError`: use them to tell a user stop from a dropped network from a failure. (Vercel AI SDK, official)
- Without resume: the stop must abort the fetch AND the server must pass the abort to the model. A Stop that only hides the UI keeps generating and billing. (LLM Best Practices, Oct 2026)
- With resume on: `stop()` is only a disconnect, not a cancel. Add a server stop endpoint that saves the latest partial message, cancels the producer and clears the active stream id. Call it BEFORE `stop()`. Never call it on unmount, page unload or route change. (Vercel AI SDK, official)
- Conflict: the two Stop rules above differ. Follow the official doc when resume is on; follow LLM Best Practices when it is off.

### Regenerate, edit and retry
- `regenerate()` re-runs the last answer and REPLACES it. Enable it only when status is `ready` or `error`. (Vercel AI SDK, official)
- Retry after an error: if the AI had started streaming, drop the partial answer and its user message, then resend. Keep the input after any error. (Vercel AI SDK, official; AI UX Playground, Oct 2026)
- Edit and retry has no strong source. Only the replace-the-failed-turn rule above is backed. The rest is not source-backed: decide on your own what an edit replaces, and say it plainly on screen.

### Scrolling and drawing
- Auto-scroll rules: chat-interface.md, section 4.
- Batch screen updates: `throttle: 50` (ms) in the Vercel hook. Keep the unfinished message in local state, commit it when done, one paint per frame, re-parse only the unfinished markdown block. (Vercel AI SDK, official; LLM Best Practices, Oct 2026)
- Send the stream through your own server route. That keeps keys off the browser and gives you auth, logs and limits. Browsers cap SSE at 6 connections per domain on HTTP/1.1 (HTTP/2 default is 100), so many tabs can stall. (LLM Best Practices, Oct 2026)
- Screen readers: announce answer START and FINISH, not every token. (AI UX Playground, Oct 2026)

### Answer content (NN/g)
- People type short, rough questions and want the answer, not a chat. Cut small talk and "great question". (NN/g, Apr 2026)
- Paragraphs of 2 to 3 sentences. Use lists, bold and headers for long answers. (NN/g, Apr 2026)
- First reply: what was asked plus caveats needed for accuracy. Offer extra detail as follow-up prompts. (NN/g, Apr 2026)
- Streaming a long dense answer can add to overwhelm. Stream, but keep answers short and structured. (NN/g, Apr 2026)
- When the app cannot help, say so in the FIRST sentence and put the nearest alternative next. Give a range or estimate instead of "check the page". (NN/g, Apr 2026)

### Leaving the page mid-answer
- Treat generation as durable work and streaming as a temporary view. Start, watch and cancel are three separate actions. (Deprey, Sep 2026)
- A disconnect is not a cancel (phone lock, lift, Wi-Fi to cell). Cancel is an explicit Stop with its own signal. Set a maximum run time, an expiry for stored output and cleanup for orphans. (Deprey, Sep 2026)
- Give each generation a stable id. Store status (running, complete, failed, cancelled) and chunks with sequence numbers. Send an explicit end event. (Deprey, Sep 2026)
- Resume by cursor (sequence number or Last-Event-ID), never by matching text. Save a chunk BEFORE sending it. Duplicates are fine, gaps are not: ignore seq at or below the last applied. (Deprey, Sep 2026)
- Stale cursor or expired window: do NOT silently restart the model. Replace the local partial with the finished message, resync, or offer an explicit retry. The server copy wins. (Deprey, Sep 2026)
- Vercel setup: `useChat({ resume: true })` calls GET `/api/chat/[id]/stream` on mount and gets 204 if nothing is running. It also reconnects when the tab becomes visible again. It needs the `resumable-stream` package, Redis and the chat id on every request (`prepareSendMessagesRequest`). A resumed stream is a full replay; set `resumeStreamIsReplay: false` only if your endpoint sends just the remaining chunks. (Vercel AI SDK, official)
- Tests to run: cut at first chunk; cut after finish but before the end event; reconnect during replay; two tabs; cancel racing finish; Redis eviction; deploy during a stream. (Deprey, Sep 2026)

## 2. Alerts: toast, banner or modal

### Pick the surface
- Two questions: can it wait, and must the user act? Can wait and no action: toast. Must act: persistent banner. Blocks the task: alert dialog (modal). (accessibility.build, Aug 2026)
- Toasts are for information that is useful but not critical. Critical items use a modal dialog, a field error or a message bar. Do not use a toast for a necessary action. (Fluent 2, official)
- Alerts interrupt, so use them sparingly. Not for plain information, not for common undoable actions, not at app start. (Apple HIG, official)
- Alert shape: title, optional text, up to 3 buttons. The title says what happened (never just "Error"), max 2 lines. Button titles are 1 to 2 word verbs; use "Cancel" to cancel; avoid "OK" unless it is info only. Destructive style only for destructive actions the user did not choose, and include Cancel. (Apple HIG, official)
- Warn BEFORE a usage wall: a credits popover with balance, refresh amount and exact refresh time. (AI UX Playground, Oct 2026)

### Duration, dismissal, stacking
- A toast with no action times out after 7 seconds. Hover pauses the timer. (Fluent 2, official)
- Anything with an action or an error must NOT sit on a timer. If you are hunting for the right seconds for an actionable toast, it should be a banner. (accessibility.build, Aug 2026)
- No universal number exists. Longer text needs longer. Pause the timer on hover AND keyboard focus, and always give a manual close. (accessibility.build, Aug 2026)
- Close button only if the info is available elsewhere, such as a notification centre. Progress toasts stay until the task is done. (Fluent 2, official)
- Stack: at most 4 toasts, 16 px apart, one consistent corner that matches the notification drawer. Combine similar parallel jobs into one toast. (Fluent 2, official)
- Title brief, body about 60 characters at most. Progress text like "10 of 17 GB". Do not show a spinner and a progress bar together. (Fluent 2, official)
- Give a stack of toasts a labelled region such as "Notifications" so a screen reader user can review it. (accessibility.build, Aug 2026)
- Conflict on duration: Fluent says 7 s; accessibility.build says no fixed number. Follow Fluent as the default, and drop the timer when an action or error is present.

### Accessibility
- The live region must already exist in the page BEFORE the message is added. A new element that carries `aria-live` and text is often silent. Hide it with a screen-reader-only style, never `display:none`. (accessibility.build, Aug 2026)
- `role="status"` (polite) for confirmations and progress. `role="alert"` (assertive) for errors and time-critical items only. `aria-atomic="false"` so only the new toast is read. (accessibility.build, Aug 2026)
- Same text twice is not announced. Clear the region, wait a beat, set the text again. (accessibility.build, Aug 2026)
- A toast NEVER takes focus. It would pull the user out of what they were doing. If it needs focus, it is a dialog. (accessibility.build, Aug 2026)
- Close control is a real `<button aria-label="Dismiss notification">`. Escape closes the newest toast. After a focused toast closes, return focus to the control that caused it. (accessibility.build, Aug 2026)
- A fixed toast must not cover the focused control (WCAG 2.4.11) and must reflow at 320 px wide (1.4.10). Auto-dismiss timers must be adjustable (2.2.1). Status must be announced without moving focus (4.1.3). (accessibility.build, Aug 2026)
- Conflict: Fluent sets every type except info to assertive. accessibility.build says polite by default, assertive for errors only. Follow Fluent's built-in `intent` if you use Fluent. If you build your own, use polite by default. Either way, do not overload assertive.

## 3. Connection and failure

### Dropped stream and resume
- Errors can arrive mid-stream AFTER a 200 (`event: error`, for example `overloaded_error`, normally HTTP 529). Do not end the UI state on a 200. Tolerate `ping` and unknown event types. (Anthropic streaming, official)
- Do not treat a closed connection as "completed". Mark a cut message "incomplete" and offer retry or continue. (LLM Best Practices, Oct 2026)
- Show the sequence Generating, Reconnecting, Generating, Complete. Keep partial text on screen. Reconnecting is not Failed. Retry automatically with BOUNDED backoff. Let the user cancel while reconnecting. Offer manual retry only when automatic recovery has run out. Never swap partial text for an error the instant the signal drops. (Deprey, Sep 2026)
- A provider stream cannot be resumed by id. Last-Event-ID works only if YOUR server stores and replays events. (LLM Best Practices, Oct 2026)
- To continue a cut Claude answer: save the partial text, then send a new request. Claude 4.5 and earlier: put the partial in an assistant message. Claude 4.6 and later: send a USER message with the partial text and a "continue from where you left off" line. Tool-use and thinking blocks cannot be recovered; resume from the last complete text block. (Anthropic streaming, official)
- Use the SDK helpers that accumulate the stream. Use streaming for large `max_tokens` to avoid HTTP timeouts. (Anthropic streaming, official)
- Throw away partial tool JSON. Validate tool input against a schema before using it. Partial prose is safe to keep. (LLM Best Practices, Oct 2026)

### Offline
- Network cut mid-request: the input must still be there and exactly one next action must be clear. (AI UX Playground, Oct 2026)
- At launch with no network, show cached or placeholder data and a quiet label, not an alert. Mail shows an indicator, not an alert, when the server is unreachable. (Apple HIG, official)
- No dated source covers a dedicated offline banner. Use the quiet-label rule.

### Timeouts
- Anthropic returns 504 `timeout_error`. A `timeout_error` can also come with 500 if the server time limit hits before the response starts. For long requests, stream (or use batches). (Anthropic API errors, official)
- Set timeouts on purpose. Connect timeout of 3 s is an example; some SDK defaults (boto3 connect 60 s) are far too long. (Konishi, Nov 2026)

### Rate limit vs quota vs overload
Three different things look like "too many requests". Read the error body, not only the status code. (Developers Digest, Oct 2026)

| Kind | Example | Retry? |
|---|---|---|
| Rate limit (short burst) | 429 `rate_limit_error` | Yes, backoff plus jitter. Retry-After is a MINIMUM wait. |
| Overload | Anthropic 529 `overloaded_error`; OpenAI 503 `server_is_overloaded` | Yes, backoff plus jitter. |
| Quota or spend wall | 402 `billing_error`; Anthropic `enforced_spend_limit_reached`; OpenAI `credit_balance_exhausted`, `organization_spend_limit_exceeded` | NO. Tell the user. Wait for reset or change the plan. |

### Retry rules by Anthropic error code (Anthropic API errors, official)
| Code | Type | Action |
|---|---|---|
| 400 | `invalid_request_error` | Do not retry. Also returned when a spend limit you set is hit. |
| 401 | `authentication_error` | Do not retry. Fix the key. |
| 402 | `billing_error` | Do not retry. Billing wall. |
| 403 | `permission_error` | Do not retry. |
| 404 | `not_found_error` | Do not retry. |
| 413 | `request_too_large` | Do not retry. Shrink the request (Messages limit 128 MB). |
| 429 | `rate_limit_error` | Retry with backoff, UNLESS it is a spend cap: that 429 has no retry-after and keeps failing. |
| 500 | `api_error` | Retry with backoff. |
| 504 | `timeout_error` | Retry; switch to streaming for long calls. |
| 529 | `overloaded_error` | Retry with backoff. |

- Every error body has `type`, `error.type`, `error.message` and `request_id`. Catch typed SDK exceptions, not text matches. The SDK retries twice by default with exponential backoff and honours retry-after. (Anthropic API errors, official)
- If the server's Retry-After is longer than your maximum wait, STOP and defer. Do not retry sooner. (Developers Digest, Oct 2026)
- Failed requests still count toward per-minute limits, so tight retry loops make things worse. (Developers Digest, Oct 2026)
- Backoff: exponential, full jitter. The AWS SDK caps one wait at 20 s. OpenAI's SDK starts at 0.5 s, doubles to 8 s with up to 25% jitter. Cap both retry count and total retry time. (Konishi, Nov 2026; Developers Digest, Oct 2026)
- Do not wrap your own retry loop around SDK retries without setting `max_retries=0`. 3 by 3 retries is 9 calls. (AI Workflow Lab, Aug 2026)
- Track the retry budget. Retries above 10% of successes means the setup needs tuning. (AI Workflow Lab, Aug 2026)
- Honest limit message: show the exact reset time in the user's local time, say what still works (other models, history, drafts, exports), keep the answer in progress, offer wait, switch or upgrade. Never "try again later" with no time. (AI UX Playground, Oct 2026)
- Conflict on cooldown numbers: AI Workflow Lab says 15 to 30 s, Konishi says seconds to low tens of seconds. Treat them as settings to tune.

### Service down and partial answers
- Say in plain words what happened and whether a retry will likely help. Confirm what was kept (input, earlier output, files). Offer ONE main recovery action: retry, fix or restore. Show codes and logs as secondary. (AI UX Playground, Oct 2026)
- Give a restore point when the AI changed something (Cursor checkpoints revert files and keep the chat). (AI UX Playground, Oct 2026)
- Partial job results: lead with counts ("Updated 42 of 48"), list each failure with its reason, keep finished work, retry ONLY the failed part. A success message over a half-done job is worse than an error. (AI UX Playground, Oct 2026)
- Name the kind of "no": won't (policy), can't (capability), not allowed (permission). Say it once and offer the closest yes. (AI UX Playground, Oct 2026)

## 4. Natural workarounds

### Fallback chain
- Order: another or cheaper model first, then a plain degraded message as the floor. Two parts is the minimum, three is the usual sweet spot. (AI Workflow Lab, Aug 2026)
- Watch cost: a stuck fallback to a pricey model can multiply the bill. (AI Workflow Lab, Aug 2026)
- Tool calls and structured output are not portable between providers. Translate them, or let the fallback be text-only. (AI Workflow Lab, Aug 2026)
- A stream cannot switch provider mid-way (the text would differ). Pick one: (1) buffer the first 300 to 500 ms on the server so an early failure switches unseen, then commit; (2) after the commit point show the truncated answer plus Regenerate; (3) silently regenerate fully (simplest, slowest). (AI Workflow Lab, Aug 2026)
- No silent retries that repeat work or spend credits. (AI UX Playground, Oct 2026)
- Offline or read-only screens: the floor is cached data with a quiet label (section 3, Offline).

### Circuit breaker
- Rolling 60 s window with at least 20 samples. Trip at 50% failures, or 25% held for 30 s. Open for 15 to 30 s with jitter, longer if the probe fails. Half-open lets 1 to 2 probe calls through. (AI Workflow Lab, Aug 2026)
- Score health per (provider, model, region): error rate, slow p95 against a baseline, 429 pressure. Models fail on their own. (AI Workflow Lab, Aug 2026)
- Trip only on dependency-level, retryable failures: throttling that survived SDK retries, 500, 503, connection errors, timeouts. Never on 400 or 403. One bad request must not open the breaker for everyone. (Konishi, Nov 2026)
- The SDK retry quota (a token bucket) makes a client fail fast when retries are futile. It is not a replacement for an app-level breaker. (Konishi, Nov 2026)
- Conflict: Konishi counts a 429 that survived SDK retries as a trip signal; AI Workflow Lab treats 429 as back-pressure that shifts traffic, not an outage. Follow AI Workflow Lab for rate limits (slow down first), Konishi for 500, 503 and timeouts.
- Give each provider its own worker limit (bulkhead) so one slow provider cannot use every worker. (AI Workflow Lab, Aug 2026)

### Safe error categories, never leak raw errors
- Show a generic message to the user. `message` and `responseBody` of SDK errors carry server text, so never render them. Prompts are not copied into client errors, but do not rely on that. (Vercel AI SDK, official)
- Handle errors with `onError` and class checks such as `APICallError.isInstance`. Test by throwing in the route handler. (Vercel AI SDK, official)
- Conflict: the SDK says generic; AI UX Playground wants the kind of error with a fix action. Follow both: on the SERVER, map every internal error to a small fixed list of user categories (rate limit, network, content filter, service busy, quota reached, unknown). The browser only ever sees the category and a request id for support. Never forward raw provider text, stack traces, request bodies, keys or tokens.
- Source gap: only Vercel's doc addresses leaking server text. Treat keys and tokens as the same rule.

## Owner's rule (not from a source)
Both items below are NOT source-backed. They are the user's rules.
- When a lookup fails, say "I could not look that up, try again." Never show "no data" or an empty answer when the lookup itself failed. (Owner's rule, not source-backed)
- Steering the AI mid-answer (typing a correction while it works) has no source yet. Do not invent a pattern. Until one exists, use Stop, then send the new message. (Owner's rule, not source-backed)

## 5. Messages sent while the agent works: queue and steer
Added 2026-11-16. Sources dated 2026-10-17 to 2026-11-16. Edit, retry and regenerate still have no in-window source: section 1 stays as it is.

Conflict: section 1 (Vercel AI SDK, official) says block a new send until `ready`. Trigger.dev (vendor) accepts messages during a run. The official doc wins as the default: keep the block. Use the rules below only when your SERVER holds the queue and can inject at a step boundary. With no server queue, section 1 stands unchanged.

Conflict: the Owner's rule above says "Stop, then send" until a source exists. A vendor source and an official product changelog now exist. Stop-then-send stays the rule for apps with no server queue; this section applies when the backend has one. Confirmed 2026-11-21.

### Two modes, named on screen
- Queue: the message waits and runs as its own turn after the current turn ends. Several queued messages run in arrival order. (Trigger.dev docs, read 2026-11-16, vendor)
- Steer: the message is injected into the running turn at the next step boundary, between tool calls. It never cuts a model response in half. (Trigger.dev docs, read 2026-11-16, vendor)
- If there is no later step boundary (a single-step answer, or the final text is already being written), a steer message becomes the next turn. The backend does this. The client does not re-send. (Trigger.dev docs, read 2026-11-16, vendor)
- Let the user turn a queued message into a steer message mid-run ("Steer instead"). (Trigger.dev docs, read 2026-11-16, vendor)
- Give a "send now" action on a queued message, by key and by click. (Claude Code release notes v2.1.312, Oct 2026, official product changelog)
- A message marked "Queue for later" must not reach the model in the middle of the running turn. Claude Code shipped that bug and fixed it. (Claude Code release notes v2.1.321, Nov 2026, official product changelog)

### What the screen shows
- Show a waiting message as a pending bubble, visibly different from sent messages. (Trigger.dev docs, read 2026-11-16, vendor)
- When the server confirms injection (Trigger.dev sends a `data-pending-message-injected` chunk), remove the bubble from the pending area and draw the message inline at the point where it entered the answer. (Trigger.dev docs, read 2026-11-16, vendor)
- Keep the spinner and Stop visible while a queued message is being prepared. (Claude Code release notes v2.1.314, Oct 2026, official product changelog)
- Stop also cancels a queued message. Claude Code fixed a message sent right after a model change that still ran after Stop. (Claude Code release notes v2.1.318, Nov 2026, official product changelog)
- For messages from a channel such as Slack, acknowledge on arrival (Trigger.dev reacts with an eyes emoji) before the queue-or-steer decision. (Trigger.dev docs, read 2026-11-16, vendor)

### Server rules
- Sending a pending message must not cancel the active stream or start a new response. (Trigger.dev docs, read 2026-11-16, vendor)
- Decide injection in code once per step boundary (`shouldInject`). A channel's stop control and approval clicks are never offered for injection: they keep their own path. (Trigger.dev docs, read 2026-11-16, vendor)
- If compaction and injection share a step, compact first, then append the pending messages, so the new instruction is never summarised away. (Trigger.dev docs, read 2026-11-16, vendor)
- Record each injection in the trace. (Trigger.dev docs, read 2026-11-16, vendor)
- A correction changes the task version. Save the new request as current, raise the version number, clear confirmations given for the old version, and drop results that arrive for the old version. (OpenAI voice docs, read 2026-11-16, official doc)
- For work already running, choose one: cancel it, change it, or let it finish and discard the result. Check its real status before telling the user "cancelled". If the old action already succeeded, handle the change from that state. (OpenAI voice docs, read 2026-11-16, official doc)
- A tool call that finishes after a new message interrupted the turn still gets its after-tool hooks. Claude Code gives them up to 10 seconds. (Claude Code release notes v2.1.319, Nov 2026, official product changelog)
- After a resume, do not join the user's next message to an old interrupted message that was not resumed. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)
- A queued message must survive compaction and a fork of the chat. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)

## 6. Composer input: attachments, long pastes and dictation
Added 2026-11-16. These come from an official product changelog: each line is a bug that shipped and was fixed. Model-side file limits and errors: multimodal-and-languages.md sections 1 to 4.

- Over-long input is never cut silently. Claude Code keeps a prompt over 50,000 characters in the chat box with a notice, and refuses a paste over the limit with a notice. (Claude Code release notes v2.1.319, Nov 2026, official product changelog)
- If an attachment cannot be used, say why and what to do. A paste that "does nothing" is the bug. (Claude Code release notes v2.1.314, Oct 2026, official product changelog)
- Pasted text and dragged-in files must land wherever the focus is, including inside a question dialog. (Claude Code release notes v2.1.314, Oct 2026, official product changelog)
- Attachment chips, menus, banners and dialogs must scale with the user's chat font size. (Claude Code release notes v2.1.317, Nov 2026, official product changelog)
- A long word in an error banner must not push its close button out of view. (Claude Code release notes v2.1.318, Nov 2026, official product changelog)
- Sending a message stops dictation first. Switching chats stops dictation too. (Claude Code release notes v2.1.311 and v2.1.323, Oct and Nov 2026, official product changelog)
- A dictation toggle acts only in the view in use, and a second press stops it. (Claude Code release notes v2.1.319, Nov 2026, official product changelog)
- When dictation stops by itself, show why and that the text so far is kept. (Claude Code release notes v2.1.307, Oct 2026, official product changelog)
- Screen reader mode must keep dictated text, pasted text and emoji typed into an answer or a permission prompt. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)

## 7. Connection and run-state marks
Added 2026-11-16. Adds to section 3. A dedicated offline banner spec still has no in-window source.

- A "Connection lost" card's Try again must reconnect. It must not send the words "Try again" as a chat message. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)
- Keep trying to reconnect by itself. A page must not stay "Disconnected" after a few minutes of failed tries. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)
- A network change (new Wi-Fi, VPN reconnect) must not leave the session shown as disconnected for a minute or more. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)
- The run-state mark comes from the server's run state. Do not show "working" when nothing is connected, or "finished" while the run continues. (Claude Code release notes v2.1.312 and v2.1.318, Oct and Nov 2026, official product changelog)
- Do not report "stopped by the user" when a service interrupted the run and nobody pressed Stop. A wrong cause can block resume. (Claude Code release notes v2.1.321, Nov 2026, official product changelog)
- A background result that cannot be delivered is never lost silently. Say it was refused and how to ask for it. (Claude Code release notes v2.1.319, Nov 2026, official product changelog)

## Do / Don't
DO
- Show the user message at once, block double submit, name a step within 1 to 2 s, show elapsed time after about 10 s, keep Stop visible.
- Save the generation on the server with an id and sequence numbers; resume by cursor; show Reconnecting.
- Treat `event: error` after a 200 as a failed message. Keep the input after any error. Offer ONE recovery action.
- Read the error body. Retry rate limit and overload with jittered backoff and Retry-After. Stop on quota and billing. Warn before limits and show the local reset time.
- Use a toast only for low-priority, reversible confirmations; a banner for must-fix items; a dialog only when blocking; an inline error for fields.
- Create the live region at page load. `role="status"` by default, `role="alert"` for errors. Pause timers on hover and focus. Cap the stack at 4.
- Put "I can't do that" first, then the nearest thing you can do.
- Map errors to safe categories on the server.
- With a server queue: name Queue and Steer on screen, inject only at a step boundary, confirm injection in the stream, version every correction.
- Say what was cut, dropped or refused: long pastes, extra attachments, dictation that stopped.
- Make Try again on a lost connection reconnect. Take the run-state mark from the server.
DON'T
- Don't show a spinner with no exit or a fake percentage bar.
- Don't treat a disconnect as a cancel when resume is on.
- Don't silently restart the model on reconnect.
- Don't auto-dismiss toasts that hold an action or an error. Don't toast form errors or critical failures.
- Don't retry billing, quota or spend-cap 429s. Don't stack your own retry loop on SDK retries. Don't use a fixed delay without jitter.
- Don't say "Something went wrong" with no next step. Don't render raw provider text, stack traces, request bodies, keys or tokens. Don't clear the input on failure.
- Don't offer Copy or Share mid-stream.
- Don't show "no data" when the lookup failed.
- Don't let a queued message enter the running turn, or run after Stop.
- Don't say "cancelled" before the backend confirms it.
- Don't cut a long prompt or drop an attachment silently.
- Don't show "working" with nothing connected, or "finished" while the run continues.
