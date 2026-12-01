# AI Elements: build the agent UI from components

How to build agent and chat UI with AI Elements, and which component implements which UX rule in this skill. Components implement the rules in ux-patterns.md, chat-interface.md, app-behavior.md and mobile.md. They do not replace them.

All doc pages were read on 2026-11-16. Tag: "shadcn docs" = ui.shadcn.com docs, a live official doc with no page date. Its in-window proof: release `shadcn@4.23.0` on 2026-10-27 and commit `4aaea19` on 2026-11-02. The Vercel docs and repo (elements.ai-sdk.dev, `vercel/ai-elements`) have no release, commit or changelog entry inside 2026-10-17 to 2026-11-16, so they failed the date check on 2026-11-16 and nothing here rests on them. What this file says about the legacy library comes from the shadcn migration pages, the npm registry and dated GitHub issues.

Contents:
- §1 What it is today, and when it fits (read first: two libraries share the name)
- §2 Install
- §3 Catalog: 3a shadcn/ui AI Elements, 21 patterns (current); 3b legacy Vercel AI Elements, 49 files and what replaces them
- §4 UX rule to component map
- §5 Wiring to the AI SDK
- §6 Accessibility, theming, known issues
- §7 Where a default clashes with this skill
- Do / Don't

## 1. What it is today, and when it fits

READ THIS FIRST: two libraries share the name. shadcn tells new projects to build from shadcn/ui components, not from the Vercel library.

- **Vercel AI Elements (legacy).** Site elements.ai-sdk.dev, repo `vercel/ai-elements`, npm `ai-elements`. Its site and README carry a notice about the library's future dated 2026-10-14, three days before the 30-day window. The notice is not used as a source here: read it on the live site before any work on the legacy library. (shadcn docs, read 2026-11-16, official doc)
- **shadcn/ui AI Elements (current).** Site ui.shadcn.com/docs/ai-elements, repo `shadcn-ui/ui`. It calls the Vercel library "AI SDK Elements", lists what replaces each of its files, and says for new projects: "Build from shadcn/ui components instead." (shadcn docs, read 2026-11-16, official doc)
- Rule: a NEW build uses shadcn/ui AI Elements. An app that already holds legacy files in `components/ai-elements/` keeps them: "You do not need to migrate", the code was copied into the project and "keeps working as is". (shadcn docs, read 2026-11-16, official doc)
- What the current one is: a set of patterns for agentic interfaces. Each is built from shadcn/ui components and copied into your project, with no package to install, so the code is yours. The page lists 21 patterns (counted from the list). (shadcn docs, read 2026-11-16, official doc)
- What the legacy one is: 49 component files copied into `components/ai-elements`. shadcn rebuilt 26 of them as patterns or components and left 23 with no replacement (counted from the two shadcn migration tables, section 3b). (shadcn docs, read 2026-11-16, official doc)

Versions and licence:

| | shadcn/ui AI Elements (current) | Vercel AI Elements (legacy) |
|---|---|---|
| Licence | MIT (repo LICENSE.md; npm `shadcn`, `@shadcn/react`, `@shadcn/helpers`) | Apache-2.0 (npm `ai-elements`) |
| Latest version | No version of its own: patterns are doc pages. CLI `shadcn@4.23.0`, released 2026-10-27. `@shadcn/react` 0.3.1. `@shadcn/helpers` 0.3.0 | `ai-elements` 1.9.1, published 2026-10-14 |
| First shipped | Changelog entry dated 2026-10-14 (date only; outside the 30-day window) | not recorded |

(npm registry and shadcn-ui/ui GitHub releases, read 2026-11-16, official doc) The legacy column is npm registry data dated 2026-10-14, outside the 30-day window: version, date and licence only.

Stack, exactly as stated:

- Current: shadcn/ui set up in the project (`npx shadcn@latest init`). shadcn/create covers Next.js, Vite, Laravel, React Router, Astro and TanStack Start. React, Tailwind and AI SDK versions: not stated on the pattern pages. (shadcn docs, read 2026-11-16, official doc)
- Current, from package metadata: `@shadcn/react` needs `react >=19`. `@shadcn/helpers` needs `ai >=7.0.0 <8`. (npm registry, read 2026-11-16, official doc)
- All pattern pages but File Tree wire to the Vercel AI SDK (`useChat` from `@ai-sdk/react`, message parts). A TanStack AI helper page also exists; it was not read. (shadcn docs, read 2026-11-16, official doc)

When it does NOT fit:

- Not React: the patterns are React components. A Shopify theme (Liquid), a plain HTML page, Vue or Svelte cannot use them. No official port was read for those. (shadcn docs, read 2026-11-16, official doc; the stack examples are this skill's reading)
- No Tailwind or no shadcn/ui setup: the patterns are built from shadcn/ui components, so set that up first or do not use them. (shadcn docs, read 2026-11-16, official doc)
- A model backend that is not the AI SDK: the components still render, but you write the mapping from your message shape to rows yourself. Trace "does not read tool parts", you pass `status` and a title. (shadcn docs, read 2026-11-16, official doc)

In every one of these cases the UX rules in this skill still apply. Build the same plan, approval, activity, error and state behaviour with the components that stack has.

## 2. Install

New project, shadcn/ui AI Elements:

- Set up shadcn/ui: `npx shadcn@latest init` (new scaffold: `npx shadcn@latest init -t [framework]`, templates `next`, `vite`, `start`, `react-router`, `astro`). (shadcn docs, read 2026-11-16, official doc)
- Add the building blocks: `npx shadcn@latest add trace code-block`. (shadcn docs, read 2026-11-16, official doc)
- Add the chat frame: `npx shadcn@latest add message-scroller message bubble input-group`. (shadcn docs, read 2026-11-16, official doc)
- Then copy a pattern: open its page and copy the code into the project. Every pattern page has a `.md` version a coding agent can read, for example https://ui.shadcn.com/docs/ai-elements/base/reasoning.md. (shadcn docs, read 2026-11-16, official doc)
- Each pattern page names the components it needs. The ones read:

| Pattern | Add command |
|---|---|
| Chat | `npx shadcn@latest add message-scroller message bubble input-group` |
| Message | `npx shadcn@latest add message bubble tooltip` |
| Prompt Input | `npx shadcn@latest add input-group attachment dropdown-menu` |
| Reasoning, Plan, Task, Queue, Sources | `npx shadcn@latest add trace` |
| Tool, Terminal, Test Results, Stack Trace | `npx shadcn@latest add trace code-block` |
| Chain of Thought, Subagent | `npx shadcn@latest add trace code-block badge` |
| Confirmation | `npx shadcn@latest add item button` |
| Inline Citation | `npx shadcn@latest add hover-card button` |
| Context | `npx shadcn@latest add hover-card progress` |
| Checkpoint | `npx shadcn@latest add marker button` |
| Suggestion | `npx shadcn@latest add button` |
| Model Selector | `npx shadcn@latest add dropdown-menu input-group` |
| File Tree | `npx shadcn@latest add collapsible button` |

(shadcn docs, read 2026-11-16, official doc)

- Whole app at once: start from the chatbot template (`shadcn-ui/chatbot-template`), "a Next.js app built with the AI SDK and shadcn/ui, with streaming chat, tool calls, web search and clarifying questions". (shadcn docs, read 2026-11-16, official doc)
- Optional packages: `npm install @shadcn/react` (headless Message Scroller and Questionnaire) and `npm install @shadcn/helpers` (scripted chats for building and tests, section 5). (shadcn docs, read 2026-11-16, official doc)

How this fits the shadcn MCP flow the owner already uses:

- The shadcn MCP server browses, searches and installs items from registries. Registries are set in the project's `components.json`. The standard shadcn/ui registry needs no configuration. (shadcn docs, read 2026-11-16, official doc)
- The base components are registry items, so the MCP can find and install them: `trace`, `code-block`, `message`, `message-scroller`, `bubble`, `marker`, `attachment`, `questionnaire`, `item`, `input-group`, `hover-card`, `progress` are all in the shadcn registry index. (shadcn registry index, read 2026-11-16, official doc)
- The 21 patterns are NOT registry items (none is in the index). Install the base components through the MCP, then copy the pattern code from its `.md` page. (shadcn registry index and docs, read 2026-11-16, official doc)

Legacy, only for an app that already uses it (legacy install commands and the legacy stack are not listed: their only source, the Vercel docs, failed the date check):

- The `@ai-elements` namespace is in the shadcn registry directory, so the shadcn MCP can list it once the project's `components.json` has it. Its health was "degraded" on 2026-11-16: "The last two CLI dry-run checks failed". Check before relying on it. (shadcn registry directory, checked 2026-11-16, official doc)
- To move a legacy file onto the new base: each shadcn pattern page has a "Migrating from AI SDK Elements" prompt. It rebuilds the file in `components/ai-elements` and "keeps every export and its props". (shadcn docs, read 2026-11-16, official doc)

## 3. Catalog

### 3a. shadcn/ui AI Elements: 21 patterns (current)

The docs list them flat, A to Z. The grouping by job below is this skill's. "Built from" is the docs' wording. (shadcn docs, read 2026-11-16, official doc)

| Job | Pattern | What it shows | Built from, key parts |
|---|---|---|---|
| Conversation | Chat | The thread. Keeps your place while the reply streams | `MessageScrollerProvider autoScroll`, `MessageScroller`, `MessageScrollerViewport`, `MessageScrollerContent`, `MessageScrollerItem messageId scrollAnchor`, `MessageScrollerButton` |
| Conversation | Message | One turn: the person's message, the agent's reply and its actions | `Message align`, `MessageContent`, `MessageFooter`, `Bubble variant="muted"`, Tooltip. Actions: Copy, Good response, Bad response, Retry, Edit |
| Conversation | Checkpoint | A point in the conversation you can return to | `Marker variant="separator"` plus a Restore button |
| Input | Prompt Input | Message field with attachments and a send button | `InputGroup`, `InputGroupTextarea`, `InputGroupAddon`, `InputGroupButton`, `Attachment` chips |
| Input | Model Selector | Two menus: the model, and how hard it thinks | Dropdown Menu inside the Prompt Input `block-end` addon |
| Input | Suggestion | A short prompt sent in one click | Row of `Button variant="outline" size="sm"` with `scroll-fade-x` |
| Reasoning and tools | Reasoning | The agent's thinking as it streams | `Trace`, `TraceCollapsible`, `TraceLine status="running"`, title "Thinking" then "Thought" |
| Reasoning and tools | Chain of Thought | A summary that expands into the steps taken | `Trace` in a `TraceCollapsible`, step rows, `Badge` per search hostname |
| Reasoning and tools | Tool | A tool call, from input to output | `Trace`, `TraceCollapsible`, `CodeBlock size="sm"` for output |
| Reasoning and tools | Subagent | A subagent run, its tool calls and result | `Trace` with a nested `Trace` |
| Plans and tasks | Plan | Steps decided before work starts, and progress ("2 of 4 done") | `Trace`, `TraceCollapsible`, `TraceDescription`, step `status` pending or running |
| Plans and tasks | Task | Steps as the agent takes them | `Trace`, one `TraceCollapsible` per task |
| Plans and tasks | Queue | The agent's todo list: To do and Completed | `Trace`, one `TraceCollapsible` per section |
| Approvals | Confirmation | Asks approve or deny before a tool runs | `Item variant="outline" size="sm"`, `ItemTitle`, `ItemDescription`, `ItemActions` with Deny and Approve |
| Sources | Sources | The links used for a reply ("Used 3 sources") | `Trace`, `TraceCollapsible`, link rows |
| Sources | Inline Citation | A source in the sentence, opens on hover | `HoverCard` on a `Button variant="secondary" size="xs"` |
| Context | Context | How much of the context window is used | `HoverCard` plus `Progress aria-label="Context used"` |
| Code | Terminal | A command and its output as it streams | `Trace`, `CodeBlock` |
| Code | Test Results | A test run, its suites and failures | Nested `TraceCollapsible`, `CodeBlock` |
| Code | Stack Trace | A failed tool call and its stack frames | `Trace`, `CodeBlock` |
| Code | File Tree | The files the agent changed, as folders | `Collapsible`, `Button variant="ghost"` |

Base components the patterns stand on (registry items):

| Component | Purpose | Key props and parts |
|---|---|---|
| Trace | "a list of lines" for agent steps. One shape for reasoning, tools, sources, plans | `TraceLine status` (`"running"`, `"error"`, `"pending"`, none = done), `TraceIcon`, `TraceTitle`, `TraceDescription`, `TraceCollapsible` (`open`, `defaultOpen` default `false`, `onOpenChange`), `TraceCollapsibleTrigger`, `TraceCollapsibleContent` (`keepMounted` default `false`) |
| Message Scroller | Chat scroll container | Provider: `autoScroll` (default `false`), `defaultScrollPosition` (`"start"`, `"end"`, `"last-anchor"`, default `"end"`), `scrollEdgeThreshold` (default `8`), `scrollPreviousItemPeek` (default `64`). Item: `messageId`, `scrollAnchor`. Hooks: `useMessageScroller` (`scrollToMessage`, `scrollToEnd`, `scrollToStart`), `useMessageScrollerVisibility` |
| Message | Row layout for one message | `align` (`"start"`, `"end"`), `MessageAvatar`, `MessageHeader`, `MessageContent`, `MessageFooter`, `MessageGroup` |
| Bubble | The message surface | `variant` (`default`, `secondary`, `muted`, `tinted`, `outline`, `ghost`, `destructive`), `align`, `BubbleContent render`, `BubbleReactions`, `BubbleGroup`. Up to 80% of the container width |
| Marker | Inline status, system note, labelled divider | `variant` (`default`, `border`, `separator`), `MarkerIcon`, `MarkerContent`, `render` |
| Code Block | Code, terminal output, logs, diffs | `CodeBlockHeader`, `CodeBlockTitle`, `CodeBlockActions`, `CodeBlockCopyButton`, `CodeBlockContent wrap`, `size="sm"`, `useHighlightedCode` |
| Attachment | A file or image chip | `state` (`idle`, `uploading`, `processing`, `error`, `done`; default `done`), `size` (`default`, `sm`, `xs`), `AttachmentMedia`, `AttachmentTitle`, `AttachmentDescription`, `AttachmentAction`, `AttachmentTrigger`, `AttachmentGroup` |
| Questionnaire | Multi-step clarifying questions: single choice, multiple choice, freeform, skippable | `QuestionnaireItem` (a `fieldset`), `QuestionnaireTitle`, `QuestionnaireInput`; owns items, answers, validation, progress |
| `shimmer` | CSS utility for "in progress" text | class `shimmer`; ships with the `shadcn` package |
| Typeset | One CSS file that styles rendered markdown | `--typeset-size`, `--typeset-leading`, `--typeset-flow` |

(shadcn docs, read 2026-11-16, official doc)

- Only the `/base/` pattern pages are in the saved source text, so part names and props above come from those pages. Other variants were not checked. (shadcn docs, read 2026-11-16, official doc)

### 3b. Legacy Vercel AI Elements: 49 files and what replaces them

From the two shadcn migration tables only. Legacy part names, props, defaults and purposes are not listed: the Vercel docs failed the date check. Read the names from the file in your own repo. (shadcn docs, read 2026-11-16, official doc)

Rebuilt (26):

| Legacy file | Now (shadcn/ui pattern or component) |
|---|---|
| `agent.tsx` | Subagent |
| `attachments.tsx` | Attachment |
| `chain-of-thought.tsx` | Chain of Thought |
| `checkpoint.tsx` | Checkpoint |
| `code-block.tsx` | Code Block |
| `commit.tsx` | Trace |
| `confirmation.tsx` | Confirmation |
| `context.tsx` | Context |
| `conversation.tsx` | Chat |
| `file-tree.tsx` | File Tree |
| `inline-citation.tsx` | Inline Citation |
| `message.tsx` | Message |
| `model-selector.tsx` | Model Selector |
| `plan.tsx` | Plan |
| `prompt-input.tsx` | Prompt Input |
| `question.tsx` | Questionnaire |
| `queue.tsx` | Queue |
| `reasoning.tsx` | Reasoning |
| `shimmer.tsx` | `shimmer` utility |
| `sources.tsx` | Sources |
| `stack-trace.tsx` | Stack Trace |
| `suggestion.tsx` | Suggestion |
| `task.tsx` | Task |
| `terminal.tsx` | Terminal |
| `test-results.tsx` | Test Results |
| `tool.tsx` | Tool |

Not rebuilt (23):

| Legacy file | Build it with |
|---|---|
| `artifact.tsx` | Card, Button and Tooltip |
| `audio-player.tsx` | An `audio` element, with Button Group and Slider |
| `canvas.tsx`, `connection.tsx`, `controls.tsx`, `edge.tsx`, `node.tsx`, `panel.tsx` and `toolbar.tsx` | React Flow, with Card and Button Group |
| `environment-variables.tsx` | Item, Badge and Switch |
| `image.tsx` | An `img` element |
| `jsx-preview.tsx` | A JSX parser, like react-jsx-parser |
| `mic-selector.tsx` and `voice-selector.tsx` | Combobox |
| `open-in-chat.tsx` | Dropdown Menu |
| `package-info.tsx` | Item and Badge |
| `persona.tsx` | A Rive animation |
| `sandbox.tsx` | Trace, Tabs and Code Block |
| `schema-display.tsx` | Collapsible, Badge and Code Block |
| `snippet.tsx` | Input Group |
| `speech-input.tsx` | Button and Spinner, with the Web Speech API |
| `transcription.tsx` | A Button for each segment, to seek to it |
| `web-preview.tsx` | An `iframe`, with Input Group for the address bar |

- shadcn did not rebuild these 23 files because "the numbers are low" on use; "Your copy keeps working". Voice UI (audio player, mic and voice selectors, persona, speech input, transcription) and the workflow canvas therefore have no current pattern. (shadcn docs, read 2026-11-16, official doc)

## 4. UX rule to component map

"Pattern" is shadcn/ui AI Elements. The last column is work no component does for you. A legacy file maps to its pattern through the tables in section 3b. (shadcn docs, read 2026-11-16, official doc)

| UX rule (home) | Pattern | Still build yourself |
|---|---|---|
| Plan before multi-step work (ux-patterns.md §3) | Plan: steps `pending`, `running`, done; title counts "2 of 4 done"; streamed as a `data-plan` part with a fixed `id` | Approve, edit and remove-step controls (buttons cannot sit inside the trigger; put them beside it). Labels for goal, external access, reversible, pause points. The server code that writes the plan part |
| Plan vs live steps | Task when steps are only known as work happens; Plan when known up front | Choosing which one per workflow |
| Approval gate for irreversible actions (ux-patterns.md §2) | Confirmation: `Item` with Deny and Approve while the tool part is `approval-requested`; `addToolApprovalResponse`; it sits outside `Trace` | The preview text: what, why, consequences, done so far, next (only `ItemTitle` and `ItemDescription` slots exist). Risk scaling. Durability across refresh and restart. Marking which tools need approval on the server (tools.md §8) |
| Activity panel apart from chat, collapsed by default (ux-patterns.md §4; see the Conflict lines in section 7) | Rows: Tool, Task, Chain of Thought, Subagent, Terminal, Test Results, File Tree. `Trace` rows start closed (`defaultOpen` `false`) unless the recipe passes `defaultOpen` or `open ?? running`; several do (section 7). Nested rows give three levels: summary, steps, output | no component: build it. Every pattern renders inside the message turn. The separate panel is yours (the docs show long output moved into a Sheet from a `TraceLine`). See the Conflict lines in section 7 |
| Meaningful events, not raw calls (ux-patterns.md §4) | `TraceTitle` is one sentence: "Ran …", "Edited trace.tsx", not just "trace.tsx" | Writing the titles per tool |
| 3-part errors: what, why, next (ux-patterns.md §6) | Pieces only: `TraceLine status="error"` with a "Failed to run …" title; `Bubble variant="destructive"`; `Attachment state="error"` with the reason in `AttachmentDescription` | no component: build it. The message with cause and one recovery action, and the safe error categories (app-behavior.md §4) |
| State: Queued (chat-interface.md §3) | `Marker role="status"` with a Spinner, or the `shimmer` class | Showing it between submit and first token |
| State: Thinking | Reasoning: title "Thinking" then "Thought", optional duration | Duration: "The AI SDK does not time reasoning", measure on the server and send as metadata. See Conflict lines |
| State: Streaming | Message plus Streamdown (third-party, named by the docs), Code Block, Typeset, Message Scroller | A caret: none in the pages read |
| State: Complete | `MessageFooter` actions: Copy (check for two seconds), Good response, Bad response, Retry, Edit | Timestamp, model label |
| State: Error | none as a message state; pieces are in the 3-part errors row | no component: build it |
| State: Regenerating, keep old versions | Retry calls `regenerate`; no versions UI | no component: build it. Keep the earlier versions yourself (chat-interface.md §3) |
| State: Stopped | none | no component: build it (mark interrupted, Continue, Regenerate) |
| Streaming scroll (chat-interface.md §4) | Message Scroller: follows only at the live edge, releases on wheel, touch, keyboard or scrollbar, `MessageScrollerButton` jumps back and resumes | Tuning on a device. See Conflict lines |
| Stop and resume (app-behavior.md §1) | none. The Chat demo only disables Send while busy (`canSend = text.trim().length > 0 && !busy`) | no component: build Stop, resume, the server stop endpoint and the reconnect states |
| Block double submit (app-behavior.md §1) | Chat demo: Send is `disabled={!canSend}`, and `canSend` is false while busy. The bare Prompt Input demo does not check busy | Keep it when you copy |
| Sources (chat-interface.md §7) | Sources ("Used 3 sources") and Inline Citation, from `source-url` parts | Dedupe by `url`; fall back to hostname when `title` is missing; turn on `sendSources: true` |
| Confidence in words (ux-patterns.md §5) | none | no component: build it |
| Feedback that does something (ux-patterns.md §8) | Good response and Bad response toggles with `aria-pressed` | What the feedback changes, the visible reply to it, storage |
| Suggestions (chat-interface.md §2 item 9) | Suggestion: sends `sendMessage({ text: suggestion })` | A dismiss control; keeping it off the composer |
| Queue | Queue is the AGENT's todo list (To do, Completed) | A queue of the USER's messages is a different thing. app-behavior.md §1 blocks a second send by default; app-behavior.md §5 allows a user-message queue only when the server holds it. The Queue pattern does not build that: build the pending bubbles yourself |
| Context and token use (chat-interface.md §3, §9) | Context: percent, used and limit, from `messageMetadata` usage | The limit ("The AI SDK does not send it"). Showing it to power users only. The near-limit warning and "Start new conversation" |
| Restore point (app-behavior.md §3) | Checkpoint: Restore keeps that turn and drops every later message | Reverting files or data the agent changed; it only trims messages |
| Clarifying questions | Questionnaire: multi-step questions (single choice, multiple choice, freeform, skippable) | Persistence, transport, close and cancel behaviour (the host owns them) |
| Model name and picker (chat-interface.md §2 item 2) | Model Selector: model and effort, sent in the request `body` | Model label on each reply |
| File upload | Prompt Input attachments, `Attachment state` | The upload itself, storage, and setting each `state` |
| Sub-agents | Subagent: nested `Trace`, checks `preliminary` | The tool that yields the subagent messages |
| Generated UI (ux-patterns.md §11) | none | no component: build it. The legacy `jsx-preview.tsx`, `web-preview.tsx` and `artifact.tsx` were not rebuilt (section 3b) |
| Conversation list, history rail (chat-interface.md §2 item 1) | none among the 21 patterns | no component: build it |
| Graduated autonomy (ux-patterns.md §1) | none (the effort menu is model effort, not autonomy) | no component: build it |
| Human handoff banner, notify on exceptions (ux-patterns.md §6, §9; chat-interface.md §7) | none | no component: build it |
| Mobile layout (mobile.md) | No phone guidance in the pattern pages read. Typeset bumps text size on smaller screens. Suggestion row scrolls sideways | no component: build it. Docked composer, safe area, 44 px targets, keyboard-open rules. Inline Citation and Context open on hover: check them on a touch screen |
| Voice | none | no component: build it. The six legacy voice files were not rebuilt (section 3b) |
| Workflow canvas (ux-patterns.md §4, tens of steps) | none | no component: build it with React Flow, Card and Button Group (section 3b) |

## 5. Wiring to the AI SDK

- The chat state is `useChat` from `@ai-sdk/react`. Render by looping `message.parts` and switching on `part.type`. The components do not fetch or hold chat state. Message Scroller "does not own messages, AI state, transport, persistence, branching, or model state". (shadcn docs, read 2026-11-16, official doc)
- Busy flag: `const busy = status === "submitted" || status === "streaming"`. Use it to disable Send and to decide which rows are running. (shadcn docs, read 2026-11-16, official doc)
- Send: `sendMessage({ text, files })` with the `FileList` from the file input. The route returns `result.toUIMessageStreamResponse()`. (shadcn docs, read 2026-11-16, official doc)
- Part type to pattern:

| Part | Pattern | Note |
|---|---|---|
| `text` | Message | Markdown through Streamdown; fenced code routed to Code Block |
| `reasoning` | Reasoning | `part.state === "streaming"` means still thinking. Several reasoning parts: one line each |
| `tool-<name>` | Tool, Terminal, Test Results, Chain of Thought, Subagent | Map `part.state` by the table below |
| `source-url` | Sources, Inline Citation | Needs `sendSources: true` on `toUIMessageStreamResponse()`, or write the part yourself |
| `data-plan`, `data-task`, `data-terminal` | Plan, Task, Terminal | Written with `createUIMessageStream` and `writer.write`. A data part with the same `id` is replaced, so it updates in place |
| `message.metadata?.usage` | Context | Set in `messageMetadata` on the `finish` part |

(shadcn docs, read 2026-11-16, official doc)

- Tool states. "Trace does not read tool parts. Map each part's `state` to a `status` and a title." (shadcn docs, read 2026-11-16, official doc)

| Tool part state | `status` | Title |
|---|---|---|
| `input-streaming`, `input-available` | `"running"` while the chat streams | Running … |
| `input-streaming`, `input-available` after the chat stops | `"error"` | Failed to run … |
| `approval-requested` | - | Not a line. An `Item` outside `Trace` with Approve and Deny buttons |
| `approval-responded` | `"running"` if approved, none if not | Running … or Denied … |
| `output-available` | none | Ran … |
| `output-error` | `"error"` | Failed to run … |
| `output-denied` | none | Denied … |

- A client-side tool "stays `input-available` after the chat stops until you call `addToolOutput`. Treat it as waiting, not failed." (shadcn docs, read 2026-11-16, official doc)
- A subagent yields preliminary output: the part is `output-available` with `preliminary: true`. Check it before showing "Ran". (shadcn docs, read 2026-11-16, official doc)
- Approval wiring, from the docs:

```tsx
useChat({
  sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithApprovalResponses,
})

addToolApprovalResponse({
  id: part.approval.id,
  approved: true,
})
```

"Approve streams the tool output. Deny streams `output-denied`. Either way, the part becomes a Tool line." (shadcn docs, read 2026-11-16, official doc)

- Short example from the docs, reasoning parts into rows:

```tsx
<Trace>
  {message.parts
    .filter((part) => part.type === "reasoning")
    .map((part, index) => (
      <ReasoningLine
        key={index}
        text={part.text}
        running={streaming && part.state === "streaming"}
      />
    ))}
</Trace>
```

(shadcn docs, read 2026-11-16, official doc)

- Restore to a checkpoint: `setMessages(messages.slice(0, index + 1))`, then send a new message. (shadcn docs, read 2026-11-16, official doc)
- Model and effort travel in the request: `sendMessage({ text }, { body: { model, effort } })`; map them to a model and provider options in the route. (shadcn docs, read 2026-11-16, official doc)
- Build and test the UI with no model: `createChat()` from `@shadcn/helpers/ai-sdk` scripts user and assistant turns (`writer.reasoning`, `writer.tool(...).output(...)`, `writer.text`, `writer.error`) and `chat.transport()` streams them through `useChat` with "no model, API route, network request, or API key". `needsApproval: true` scripts an approval pause. Transport `delayMs` defaults to `50`. Use it for the screenshot tests at 1 s, 10 s and 60 s (app-behavior.md §1) and for every tool state. (shadcn docs, read 2026-11-16, official doc)

## 6. Accessibility, theming, known issues

Accessibility the docs state:

- Trace adds no roles. A bare `TraceLine` is a `span`, not a tab stop. Inside `TraceCollapsibleTrigger` it is a button with `aria-expanded`. `TraceIcon` is hidden from assistive tech, so `TraceTitle` is the accessible name. (shadcn docs, read 2026-11-16, official doc)
- Status is colour and motion only, so say it in the title: "Running pnpm build", "Failed to run pnpm build". (shadcn docs, read 2026-11-16, official doc)
- `MessageScrollerViewport` is `role="region"`, `aria-label="Messages"`, `tabIndex={0}`. `MessageScrollerContent` is `role="log"` with `aria-relevant="additions"`: new rows are announced, token changes are not. Pass `aria-busy={status === "streaming"}` to hold announcements until the row is complete. This matches app-behavior.md §1 (announce start and finish, not every token). (shadcn docs, read 2026-11-16, official doc)
- Icon-only action buttons need `aria-label`. Feedback toggles need `aria-pressed`. In-progress notes use `Marker role="status"`. (shadcn docs, read 2026-11-16, official doc)
- Links that open a new tab get `sr-only` text "(opens in a new tab)". (shadcn docs, read 2026-11-16, official doc)
- Reduced motion: the `shimmer` animation and the running-title shimmer stop on their own. (shadcn docs, read 2026-11-16, official doc)
- Code Block: content is focusable (`tabIndex={0}`), copy button is labelled "Copy" and a polite live region announces "Copied"; diff lines carry `+` or `−` as well as colour. Disable copy until the closing fence arrives with `useIsCodeFenceIncomplete` (needs `isAnimating` on Streamdown). (shadcn docs, read 2026-11-16, official doc)
- `TraceCollapsibleContent` mutes its text; give a block with a muted background `text-foreground` to keep contrast. Contrast is still yours to check (chat-interface.md §8). (shadcn docs, read 2026-11-16, official doc)

Theming and customisation:

- Pattern code is copied into your repo; you edit the file to change it. The component API tables list `className` on the parts. (shadcn docs, read 2026-11-16, official doc)
- Typeset has three controls: `--typeset-size`, `--typeset-leading`, `--typeset-flow`. It avoids restyling earlier blocks when a new block streams in. Check its line height against chat-interface.md §5 (about 1.6). (shadcn docs, read 2026-11-16, official doc)
- `shimmer` uses relative colour syntax and `color-mix()`. In older browsers the text "can render transparent": guard with `supports-[color:oklch(from_white_l_c_h)]:shimmer`. (shadcn docs, read 2026-11-16, official doc)

Known issues and limits (GitHub, all dated inside 2026-10-17 to 2026-11-16; practitioner reports, open unless noted):

- Message Scroller, `@shadcn/react` 0.3.1: PageUp during streaming sometimes does not release auto-follow (2 of 10 runs in the report), so new chunks pull the reader back down. (shadcn-ui/ui issue #12550, 31 Oct 2026, practitioner)
- Message Scroller: a chat opened with saved messages can jump to its first `scrollAnchor` when a spinner or error box inside the content is removed, or a message id changes from an optimistic id to a server id. On 0.3.1 the view scrolls to the first message. The fix is an open PR, not released; the PR text gives no workaround, so test these three cases. (shadcn-ui/ui PR #12626, 6 Nov 2026, practitioner)
- Message Scroller got a fix on 2026-11-02 for dead space left after a manual scroll during an anchored stream. Update `@shadcn/react` when the next release lands. (shadcn-ui/ui commit 4aaea19, 2 Nov 2026, official)
- Questionnaire, `@shadcn/react` 0.3.1 on React 19.3: an item with choices and an input throws "Maximum update depth exceeded" when it hydrates inside `<Suspense>`. (shadcn-ui/ui issue #12596, 5 Nov 2026, practitioner)
- Questionnaire: a controlled input can lose every keystroke when a browser extension (LanguageTool) inserts nodes beside it. (shadcn-ui/ui issue #12660, 11 Nov 2026, practitioner)
- Several copied shadcn components do not type-check under `exactOptionalPropertyTypes`. (shadcn-ui/ui issue #12493, 27 Oct 2026, practitioner)
- Prompt Input has no inline tokens for `/skill` or `@mention`; the request was closed, with an open PR (#12639). Build it yourself for now. (shadcn-ui/ui issue #12590, 4 Nov 2026, practitioner)
- Legacy Prompt Input sends files as data URLs, not hosted URLs: bigger payloads (about 33% base64 overhead) and heavy chat history rows. PR #523 is open and unmerged. (vercel/ai-elements issue #89 and PR #523, updated 21 Oct 2026, practitioner; the 33% is an unchecked claim)
- Legacy Prompt Input with `PromptInputProvider` clears text typed while an async submit is pending. PR #522 is open and unmerged. (vercel/ai-elements PR #522, 19 Oct 2026, practitioner)

## 7. Where a default clashes with this skill

Conflict: the Reasoning, Chain of Thought and Terminal pages open a row while it runs and close it when the work ends (`open ?? running` or a variant; "If the person opens or closes it, their choice wins"), while core rule 10 and chat-interface.md §3 say collapsed by default. The component docs are official and cover this exact behaviour, so by the SKILL.md tie-break they win for a RUNNING row: it opens while it runs and closes when done. A finished row stays closed, which is the Trace default (`defaultOpen` is `false`); several demos pass `defaultOpen` (Queue, Test Results, Stack Trace, Subagent and File Tree among them), so do not copy that without a reason (confirmed 2026-11-21).

Conflict: the patterns put tool and step rows inside the chat turn ("The steps an agent takes inside a turn, like Reasoning, Tool and Plan, are built on Trace"), while ux-patterns.md §4 (a vendor post) wants the activity log in a panel apart from the thread. The component docs are official and cover this layout, so by the SKILL.md tie-break they win as the default: step rows sit in the turn, summary first (ux-patterns.md §4, "summary by default, detail on demand"), with long output moved to a Sheet as the Tool page shows. A separate panel is still allowed, and no pattern provides it: build it from the same `Trace` rows when a run is long (confirmed 2026-11-21: this softens core rule 10).

Conflict: Stack Trace shows server stack frames and its recipe returns `error.stack` from `onError`, while app-behavior.md §4 says never render stack traces or raw server text. The shadcn page itself says "only send it in development", so the two agree for production: `onError` returns a safe category and Stack Trace stays a developer-only view.

Conflict: the Prompt Input pattern sends on Enter (Shift+Enter is a new line) while chat-interface.md §2 item 6 and §8 say Cmd+Enter sends; the component docs are official and cover this exact behaviour, so by the SKILL.md tie-break they win: keep Enter to send and Shift+Enter for a new line (confirmed 2026-11-21).

Conflict: Message Scroller ships `autoScroll` off and an 8 px edge threshold (`scrollEdgeThreshold`), and settles a new turn near the top when `scrollAnchor` is set, while chat-interface.md §4 says follow within 100 px of the bottom. The component doc is official and covers this behaviour, so by the SKILL.md tie-break it wins: use the Chat pattern as documented (`autoScroll` on, `scrollAnchor` on the person's turn, `MessageScrollerButton` kept). That also gives the skill's follow-then-release behaviour. Keep the default threshold of 8 unless device tests say otherwise: 100 px is Setproduct's number only (confirmed 2026-11-21).

## Do / Don't

- DO start new builds on shadcn/ui AI Elements; keep legacy Vercel files only where they already exist.
- DO check the stack first: React, Tailwind, shadcn/ui, AI SDK `useChat`. If it does not fit, apply the same UX rules with that stack's components.
- DO install base components with the shadcn CLI or MCP, then copy the pattern from its `.md` page.
- DO map every tool part `state` to a `status` and a sentence title, including the "stopped while running" case.
- DO put Confirmation outside `Trace` and write the what, why and consequence text yourself.
- DO script every state with `createChat` and screenshot it before shipping.
- DO pass `autoScroll` and `aria-busy` on the Message Scroller, and label every icon button.
- DON'T treat a component as the rule. Plan edit controls, 3-part errors, Stop, resume, confidence, autonomy levels, the history rail and phone layout have no component: build them.
- DON'T leave finished reasoning or tool rows open, and DON'T copy `defaultOpen` from a demo without a reason.
- DON'T send `error.stack` to the browser in production.
- DON'T start a new project on the legacy Vercel library. shadcn says new projects build from shadcn/ui components.
- DON'T add a user-message queue (it needs a server-held queue, app-behavior.md §5), voice or a workflow canvas just because a component exists.
- DON'T rely on hover-only parts (Inline Citation, Context) on phones without testing touch.
