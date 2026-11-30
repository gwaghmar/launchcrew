# AI chat interface: anatomy, states, layout, accessibility

Source: Roman Kamushken, "AI chat interface UI design and the states users never see", Setproduct Blog, May 29, 2026.
https://www.setproduct.com/blog/ai-chat-interface-ui-design
Trust: vendor design blog (sells a Figma kit), no research data. The main chat UI source. All 13 pages read.
Tag on every rule: (Setproduct, May 2026). Precedence: SKILL.md, "Where sources disagree". Each clash has one "Conflict" line saying which to follow.
Phone-only extras: mobile.md. Scored checks: review-checklist.md, sections N and O.

## 0. Core idea
- AI chat is a tool first, a conversation second. It is not a messenger skin and not a search results page.
- Three things make it its own category:
  - The reply is generated, so the same question can give a different answer. Give cues that explain this without scaring users.
  - The reply takes time and arrives piece by piece. Streaming is the biggest UX difference from other UI.
  - The reply can be wrong and confident. The UI must help users check it, not hide the problem.
- The failure mode matters most. Messaging fails by silence, scripted bots fail by dead ends, AI chat fails by confident wrong answers. Make that failure visible and recoverable.

## 1. AI chat vs scripted chatbot vs messaging
| Aspect | AI chat | Scripted chatbot | Messaging |
|---|---|---|---|
| Reply from | Language model | Rules or decision tree | A person |
| Reply time | 1 to 30 s, streamed | Instant | Seconds to days |
| Reply shape | Long, structured, often code | Short, buttons | Short, casual |
| Failure | Wrong answers, drift | "I did not understand" dead end | Misread tone, no reply |
| Input | Long prompts, files, follow-ups | Short replies, buttons | Short text, emoji, voice |
| History | Saved long term | Per session, often dropped | Permanent |
| Edit old turn | Yes, often re-runs the branch | Rarely, flow restarts | Recent message only |
| Trust signals | Sources, citations, model name | "I am a bot" note | Profile photo, online status |
| Layout | One wide column, history sidebar | Bottom-right widget, 360 px | Two panes, list plus thread |

## 2. Anatomy: the nine regions to check
1. **Conversation list.** Left rail or drawer of past threads. Each shows a title (made from the first prompt or summarised), time, sometimes a model or project tag. Users now expect it; without it they assume history is lost, and a refresh that wipes work is a top anti-pattern.
2. **Header.** Model picker, conversation title editable in place, share, per-chat settings. The model picker works like tabs: one active choice. Keep the header slim; it must not compete with messages. Show the model name on every reply, even as a small label, so users can switch up or down.
3. **Message stream.** The whole product; everything else serves it. Cap width near 720 to 768 px (Claude.ai and ChatGPT about 768, Perplexity about 720). Wider gets unreadable. Use flat, full-width messages with subtle shading, not SMS-style round bubbles; bubbles are fine only in a small in-app widget.
4. **User message.** Visually distinct from the reply. Editable. Editing either forks or replaces the conversation from that point; make the choice explicit, never lose context silently.
5. **Assistant message.** Rich Markdown: headings, lists, tables, math, code blocks with a copy button that shows a short checkmark after copying. Has its own states (section 3).
6. **Composer.** Multi-line box with attach, model picker if not in header, send, shortcut hints. Cmd+Enter sends, Shift+Enter is a new line. Grows with text up to a cap, then scrolls.
7. **Stop and regenerate.** "Stop generating" while streaming, swapped for "Regenerate" or "Try again" when done. Non-negotiable.
8. **Per-message actions.** Copy, edit, like, dislike, share, branch from here. On hover on desktop, always visible on mobile. Add actions for your users' real jobs (Cursor adds "Apply to file"), not a generic toolbar.
9. **Suggestions and follow-ups.** Optional chips under the last reply. Useful when exploring, harmful when the user knows what they want. Must be dismissible and never cover the composer.

## 3. The eight states of an AI message
Most teams ship only streaming and done; that is why chat feels janky.
- **Queued.** Submitted, no tokens yet, usually 200 ms to 2 s. Show a placeholder with a soft pulsing dot or one shimmering line. Never a percentage bar: there is no progress to report.
- **Thinking.** Separate reasoning phase. A collapsible section above the answer, collapsed by default. Honest labels: "Thinking", "Reasoning", "Searching the web". Not "Working on it".
- **Streaming.** Tokens render live, caret blinks, layout reflows (section 4).
- **Complete.** Final Markdown pass, show per-message actions, timestamp can appear. Token count and cost help power users but distract everyone else.
- **Error.** Network drop, rate limit, content filter, context window full, model timeout: each gets its own message and the one action that fixes it ("Try again", "Switch model", "Shorten prompt"). Never one generic "Something went wrong", and never a generic toast. The general what-why-next rule: ux-patterns.md, section 6. Server-side safe categories: app-behavior.md, section 4.
- **Regenerating.** Keep old answers in a carousel of versions (ChatGPT and Claude.ai do this), so users can compare and copy. Better than deleting or hiding in an accordion.
  Conflict: Vercel's `regenerate()` replaces the last answer in SDK state (app-behavior.md, section 1). That doc describes SDK behaviour, not screen design, so Setproduct wins for the screen: keep earlier versions yourself (skill's own merge, not source-backed).
- **Stopped.** Keep the partial reply, mark it interrupted, offer "Continue" and "Regenerate". Never delete partial output.

## 4. Streaming, in detail
- **Why stream.** Waiting for the full reply means 10 to 30 s of spinner. Streaming shows the first word in 200 to 600 ms. Same total time, far shorter felt time. 10 to 30 s total is fine if streaming starts fast with a caret; a 2 s blank screen is what kills it.
- **Caret.** A blinking caret at the end of streamed text is the cheapest "still working" signal. Bar, square or pulsing dot all work. Without it a paused stream looks finished. No fake slow typing on a fast model: fast and honest beats slow and theatrical.
- **Markdown mid-stream.** Parse incrementally. Show a code block as plain text until its closing fence arrives, then highlight in a second pass. Avoid showing raw backticks or re-rendering the whole block (flicker).
- **No scroll jank.** Auto-scroll only if the view is within 100 px of the bottom when new tokens render. The moment the user scrolls up, lock position and show a floating "Jump to latest" button. Never drag the user back down. The 100 px is Setproduct's number only; tune it on a device.
  Conflict: NN/g (launch-and-measure.md source) keeps the view at the top of a long new answer instead of following the stream. No official doc covers this, so Setproduct wins.
- **Stop button place.** Bottom of the stream, near the composer, big enough to hit easily. Hide it the instant streaming ends.
- **Speed tricks:**
  - Show the user's message instantly (app-behavior.md, section 1); it saves 100 to 300 ms of felt time.
  - First token in under 800 ms. It matters more than total time.
  - Batch repaints instead of painting every token (Setproduct says 30 to 60 ms windows; app-behavior.md, section 1 has the official setting).
- Streaming is a joint design and engineering problem from day one. You cannot polish away a slow first token, or engineer away a layout that reflows on every chunk.

Conflict: app-behavior.md (from Vercel AI SDK) covers stop and resume plumbing. Follow it for how Stop behaves when answers can resume; follow this file for where Stop sits and how it looks.

## 5. Layouts
- **Desktop two-pane (standard).** History rail left, message column capped at about 720 to 768 px, optional right panel for artifacts (code, document, citations). Rail collapses to icons under about 1200 px wide. Artifact panel slides in only when there is something to show.
- **Desktop IDE embed.** Chat strip 400 to 520 px wide beside the editor, composer at the bottom growing upward. Never a full-page or tabbed chat inside an IDE: users need code and chat side by side.
- **Mobile single column.** History in a slide-in drawer (hamburger or top-left avatar). Stream full width with 16 px side padding. Composer pinned to the bottom, rises with the keyboard. Send and Stop large, thumb-reachable, high contrast. No floating buttons over streaming text.
- **Mobile input-first.** For task-scoped assistants (summarise this, write that): centred input plus a few suggestion chips, no history until the first send. Lighter, avoids the empty-chat feeling.
- **Composer docked, never floating.** A floating composer over the last message is the most common mobile bug. Give the stream bottom padding equal to the composer height. Let the keyboard push it without a jump. Handle iOS safe areas; test on a notched phone.
- **Reading width.** Line height about 1.6. About 65 to 72 characters per line; never past 80.

## 6. When chat is the wrong pattern
Ask first: "Would this be better as a button?" If yes for 80% of uses, ship the button. Chat should almost never replace a form: forms win for structured input with validation. Sometimes no AI is right.
| User goal | Best pattern |
|---|---|
| Quick defined change (translate, summarise, rewrite) | Inline action or button |
| Open question with follow-ups | Full chat |
| Make an artifact (image, slide, doc) | One prompt plus result canvas |
| Questions about one document | Sidebar chat scoped to that document |
| Write code | IDE chat plus inline diff |
| Multi-step automated task | Agent UI with a step list, not chat (chat hides the plan) |
| Customer support | AI chat with a handoff to a person |
| Quick command in an app | Command palette with AI suggestions |
| Brainstorm, no set output | Full chat |

## 7. Lessons from five kinds of product
- **General assistant** (Claude.ai, ChatGPT): restraint. Clean stream, power features one click away. Side panels to iterate on one output.
- **Coding assistant** (Cursor, Cline, Copilot Chat): pair every reply with a concrete action button ("Apply", "Insert at cursor", "Open in editor"). Chat without action is expensive documentation.
- **Research** (Perplexity): numbered citations linking to sources on every factual reply from retrieval. Without sources you ask users to take the model's word. Never fake citations for creative work. Zylos agrees: sources let users catch hallucinations (Zylos, May 2026, vendor).
- **In-app assistant** (Notion AI, Linear AI): knows the current context without being told. Smaller context, lighter UI; task-scoped ones need no history. The biggest mistake is chat bolted on as a floating widget with no context: give it the current document, selection or project.
- **Support hybrid:** handoff to a person must be visible, with a banner such as "Connecting you to a person" and a wait time. Never a silent handoff.

## 8. Accessibility
- **Live region.** Put the assistant message in `aria-live="polite"`, never `assertive` (it interrupts during long replies).
  Conflict: app-behavior.md announces only answer start and finish. This is not a layout or state rule and no official doc covers it, so follow app-behavior.md: polite region, start and finish only, not every token.
- **Keyboard.** Every action has a keyboard path: send, stop, regenerate, copy, edit, switch model. Tab order: composer, then actions on the focused message, then header. Cmd+Enter sends, Esc cancels an edit. Test the whole product with no mouse.
- **Focus.** After submit, focus stays in the composer. Editing an old message moves focus to the edit field. When a reply finishes, do not move focus.
- **Contrast.** WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text, code blocks included (pretty low-contrast syntax themes often fail). Check with a tool, not your eyes.
- **Reduced motion.** Caret blink, sliding chips and auto-scroll all respect `prefers-reduced-motion`; switch to instant changes.
- **Reading order.** Put per-message actions after the message text in the page order, so screen readers read the answer before "copy, regenerate".

## 9. Anti-patterns not covered above
- Accuracy disclaimer ("AI can make mistakes") on every message. Show it once on the welcome screen and again on errors. The legal "this is AI" notice is a separate rule: memory-and-privacy.md, section D.
- Locking the whole screen while streaming. Let users scroll, read and copy. Sending a new message mid-stream: app-behavior.md, section 1.
- Silent context truncation. Show "Earlier messages summarised" or warn near the limit, and offer "Start new conversation" before replies degrade.
- Adding chat everywhere (section 6).
