# Phone screens

Source: one vendor design blog (Setproduct, 29 May 2026), the main chat UI source. Setproduct sells a Figma UI kit; there is no study behind the rules. No other approved source covers phones. Source tags are in references/sources.md.

Most phone rules live in chat-interface.md, so they are not repeated here:
- Single column, 16 px side padding, history drawer, docked composer that rises with the keyboard, safe area, notched-phone test, large Send and Stop, input-first layout: chat-interface.md, section 5.
- Per-message actions always visible on phones (no hover): chat-interface.md, section 2, item 8.
- Auto-scroll and "Jump to latest": chat-interface.md, section 4.
- Reduced motion, contrast, focus, live region: chat-interface.md, section 8.

## Phone-only rules
- With the keyboard open: bottom padding equals composer height plus safe area; show only the last 2 or 3 messages; Send and Stop at least 44 px tall; hide extra header items. (Setproduct, May 2026)
- Line length is limited by the phone width already; check tablets for the 65 to 80 character rule. (Setproduct, May 2026)
- Test on a real phone with a notch and the keyboard open before shipping. (Setproduct, May 2026)

## Not covered
- Phone gaps (offline state, push notifications for long runs, battery, small-screen approvals) are listed in SKILL.md, "Known gaps". Mark any rule you add for these "not source-backed".
- Do not treat any rule here as proven. It is one vendor's opinion.

Added 2026-11-16: sections 1 to 6 below. Sources dated 2026-10-17 to 2026-11-16. They are numbered so other files can point at them as `mobile.md §N`. The older text above is unchanged.

## 1. Run long agent work off the phone
- A long multi-step task that runs on the device can lose its progress when the app is closed. Run it on a backend. The app connects to the session, shows progress, and asks for input only when needed. (Android Developers blog, updated Nov 2026, official platform blog)
- With the agent on the backend, progress is not lost when the app goes to the background or loses its internet connection. (Android Developers blog, updated Nov 2026, official platform blog)
- Keep API credentials and the multi-step orchestration on the backend, not on the phone. (Android Developers blog, updated Nov 2026, official platform blog)
- Stream progress to the app as typed events over Server-Sent Events (the post uses the AG-UI protocol: lifecycle events, text, tool calls, state). The app sends back user messages, tool results and action events. (Android Developers blog, updated Nov 2026, official platform blog)
- Reconnect, resume by cursor and "disconnect is not cancel": app-behavior.md, section 1 (Leaving the page mid-answer). Those rules apply to phones as written.

## 2. Reconnect and run state on phones
- After sleep or a pause, reconnect fast, and keep trying without a user action. (Claude Code release notes v2.1.318 and v2.1.323, Nov 2026, official product changelog)
- Switching Wi-Fi or a VPN reconnect must not show the session as disconnected for a minute or more. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)
- The phone must not show a turn as finished while the run continues. Claude's iPhone app did this after a reply was cut off at a tool call or after a refused image or document was removed. Take the state from the server. (Claude Code release notes v2.1.318, Nov 2026, official product changelog)
- Messages the agent sends to a session must not appear as the user's own messages in the phone app. (Claude Code release notes v2.1.311, Oct 2026, official product changelog)
- More connection marks: app-behavior.md, section 7.

## 3. Notifications for long runs and approvals
- A notification that asks for approval must say WHAT is being approved. Claude Code fixed phone notifications that did not show what Claude was asking permission for. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)
- One event, one notification. Claude Code fixed a duplicate notification, false "needs input" notifications after the user had already replied, and repeated ones. (Claude Code release notes v2.1.318 and v2.1.323, Nov 2026, official product changelog)
- Notify when a scheduled run cannot start, not only when a run ends. (Claude Code release notes v2.1.323, Nov 2026, official product changelog)
- Do not show tips or reminders about push notifications when push is hidden in settings or turned off by the organization. (Claude Code release notes v2.1.314, Oct 2026, official product changelog)
- For a long task with voice closed, a backend completion event can start a new session and tell the user the result is ready. (OpenAI voice docs, read 2026-11-16, official doc)

## 4. Approvals and choices on small screens
- The thing being approved (file path, command) stays on screen. Shorten the reason first: a long reason must not push the command off the screen. The source is a terminal UI; applying it to phones is this skill's reading. (Claude Code release notes v2.1.314, Oct 2026, official product changelog)
- Two approval prompts at once: each shows its own file path or command. Claude's mobile apps showed the second one empty until fixed. (Claude Code release notes v2.1.317, Nov 2026, official product changelog)
- Long options that wrap must stay fully readable on a narrow screen. Also from a terminal UI. (Claude Code release notes v2.1.325, Nov 2026, official product changelog)
- Ask with native controls, not typed text: an option picker for choices, a seat grid for seats, a status card for progress. The Android sample "relies on UI instead of text to interact with the user". (Android Developers blog, updated Nov 2026, official platform blog)
- The backend can describe the UI as JSON from a fixed component catalog (A2UI), so a layout change needs no app release. Backend and app share one catalog id; when the catalog changes, raise its version and update the app's component class, or parsing fails. (Android Developers blog, updated Nov 2026, official platform blog)
- Tell the model which components exist by compiling the catalog's schemas into the system prompt, and restrict it to an allowed list. (Android Developers blog, updated Nov 2026, official platform blog)

## 5. Voice sessions on phones
- Close the voice session when idle and during long backend work, and keep the backend task running. Offer a "Resume conversation" button or push-to-talk. A closed session cannot listen. (OpenAI voice docs, read 2026-11-16, official doc)
- Muting the microphone leaves the session active. (OpenAI voice docs, read 2026-11-16, official doc)
- Full voice rules: multimodal-and-languages.md, sections 7 to 10.

## 6. Still open (no source in the 30-day window)
- Battery use and mobile data use of streaming and voice.
- iOS Live Activities and Android Live Updates for agent runs. The one source found was a vendor post dated one day before the window, so it is not used.
- A dedicated offline banner spec for phones.
- Do not write rules for these from memory.

## Do / Don't
DO
- Run long agent work on a backend and let the phone reconnect to it.
- Take the run state from the server. Reconnect by yourself after sleep or a network change.
- Put what is being approved in the notification and keep it visible in the prompt.
- Use native pickers and cards for choices.
- Close idle voice sessions and offer "Resume conversation".
DON'T
- Don't run a multi-step agent only on the device.
- Don't send duplicate or false "needs input" notifications.
- Don't let a long reason hide the command being approved.
- Don't show "finished" while the run continues.
