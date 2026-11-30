# Quick check: <app name>

Template for the recommendation page. Shape follows `references/quick-check-workflow.md`, Step 5. Replace every `<...>`. Keep it to one page. Delete this paragraph when the page is filled in.

| Field | Value |
|---|---|
| Date | <YYYY-MM-DD> |
| App and live URL | <name, URL> |
| Version checked | <deployment id or git sha, and its date> |
| Who else is changing the app | <name or "nobody"> |
| Mode | <recommend only / files may be changed> |

## 1. Evidence used
| Route | Reached? | Note |
|---|---|---|
| Live app in the browser | <yes / no> | <...> |
| Run records (trace table, logs, transcripts) | <yes / no> | <...> |
| Database | <yes / no> | <...> |
| Command-line login for the host | <yes / no> | <...> |
| Code of the live deployment | <yes / no> | <...> |

Card fields left empty because a route was not reached: <list, or "none">.

## 2. Verdict
**<One line that names the gap to fix first.>**

## 3. Run cards
| # | Question | Matches the truth? | Truth and its source (say when it is only the app's own data) | Tools picked | Time | Tokens in / out | Cut lists, timeouts, errors |
|---|---|---|---|---|---|---|---|
| 1 | <...> | <yes / no / partly> | <...> | <...> | <...> | <...> | <...> |

## 4. Findings and how to fix them
| # | What is wrong | Proof | How to fix it (file and change) | Size | Re-test with | Status |
|---|---|---|---|---|---|---|
| 1 | <the gap to fix first> | <card # or file:line> | <...> | <small / medium / large> | <question #> | open |

Status values for the fix loop: open, fixed, not fixed, worse.

## 5. Items
| Step | Item | Score | Rests on |
|---|---|---|---|
| 1 | A2 | <0 / 1 / 2 / N/A / not checked> | <card # / run record / code only> |

## 6. Tokens
- This check used: <agent tokens, time, tool steps; filled in by the main session>.
- Per answer, from the cards: <tokens in / out for each question>.

## 7. Skill notes
- Pointers that did not resolve: <list, or "none">.
- Unclear or wrong in the skill: <list, or "none">.
