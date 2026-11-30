# Quick check workflow: a small test that gets the whole picture

Use for "make the AI answer better" or any fast look at an existing AI app. It ends in one page of recommendations, then a fix loop.

This workflow is the skill's own process, shaped by the user's steers of 2026-11-21. The items it scores, and their rules, come from the sources in review-checklist.md.

Who does what:
- Main session: probes the routes, asks the user, asks the live questions, writes the run cards, saves the page, runs the fix loop.
- One agent at most (pass `model` explicitly; use a strong model): reads the cards and the code, scores, drafts the page. It only reads. It asks no live questions and changes nothing in the app.

## Step 1. Probe the routes (before asking anything)
Read the app's memory and project notes first. They often say which route works and which rules apply to that app.
Then test each route with one cheap call and write down which ones work. Do not wait on a route that hangs: mark it "not reachable" and go on.
1. The live app in the browser: the URL opens and is signed in.
2. Run records: the trace table, the app logs or saved transcripts.
3. The database the app reads.
4. The command-line login for the host.
5. The code of the live deployment: an export of what is deployed, not an old local copy.

## Step 2. Ask the user once
One message, at most 4 questions, the recommended answer first. Skip every question that memory, the project notes or Step 1 already answers.
1. One bad example: a question the AI got wrong, and what the right answer was.
2. Live questions: "May I ask the live app N questions? Each one is saved in its log." The default N is 3. More than 5 needs a new yes.
3. Who else is changing this app now, a person or another agent, so the work does not collide.
4. Recommend only, or may files be changed in the fix loop?

Then say in one line which route you will use, and why it is the cheapest one that gives real evidence.

## Step 3. Limited test: few questions, everything captured
Pick the questions for impact: the user's bad example first, then one question with a number that can be checked, then one the agent should refuse or ask back on. The app's own saved test set is the next source.

Write one run card per question. Capture all of this in the same pass, so no question is asked twice:
- the question, and the scope or settings sent with it
- the answer, word for word
- the truth, read in the same minute, and where it came from. Say plainly when the truth is the app's own data and not the database itself
- match: yes, no or partly, for each number or claim
- the tools offered to the model and the tools picked, in order, with each input and result size
- lists a tool cut short, checks that timed out, errors
- model rounds, tokens in (and how many were cached), tokens out, time, slowest step
- what the answer said it did not check

Evidence ladder, best first. It decides how full a card can be.
1. Logs and traces. Find where the app records each run: a trace table, app logs, saved transcripts (item G1, observability.md §1). They give the tools offered, the exact inputs and the per-round detail.
2. No access to the logs. Use the steps the app shows on its own screen and its API responses. Say on the page that the logs were not read, and which card fields are empty because of it.
3. Code. Read it to explain what the cards show. Code alone shows what can happen, not what did happen. A score that rests on code only says so.
4. The app records nothing per step. Then no score can rest on runs: score G1 as 0 and make it the gap to fix first, ahead of the fast pass order. The first fix is a record of every step (the request, the routing choice, each tool call with input and result size, each model round, tokens, time, errors, the finish): observability.md §1 and §3. Then run the Quick check again.

With no yes for live questions, or no route to the app: skip the cards, say so on the page, and score from records and code only.

## Step 4. Score
The main session briefs the scorer with four things: this step, the fast pass at the end of review-checklist.md (the item order and the gap rule), the page template, and the run cards. The scorer does not need the rest of SKILL.md.
The scorer reads in this order: the run cards, then the fast pass, then only the code files that the cards and the items point to.
- Score each item 0, 1 or 2 as in "How to score" at the top of review-checklist.md. Score N/A, with a reason, when the app has no such feature. Write "not checked" when the evidence cannot show it. Never guess.
- Go through every fast pass step that fits the app.
- Read the item rows first. One grep for the IDs gives the full text of each check. Open a home section only when the item row is not enough.
- An item with two parts, where the evidence shows only one part: score the part you can see, give at most 1, and name the part that is not checked.
- Each score says what it rests on: a run card, a run record, or code only.
- B5 (transcripts read weekly) is a human habit. The agent writes "not checked"; the main session may ask the user.
- G1 is not in the fast pass order. Score it through the ladder in Step 3: records were read, score it; records exist in the code but were not read, write "not checked"; the app records nothing, score 0 and it is the gap to fix first.
- With no run records, the tools offered and the real result sizes cannot be seen. Give C3 and D1 at most 1 and say why.
- J4 names canonical SQL. When the truth for a question is not SQL (an API or a file), apply the same check with that truth read and say so. This reading is the skill's own.
- One grep to settle an N/A is allowed, for example for embedding, vector or index code in step 7.

## Step 5. The recommendation page
Shape: `assets/quick-check-report-template.md`. Keep it short, with the verdict and the findings first. Save it where the user can open it: in the app repo as `docs/ai-review/quick-check-<date>.md`, or in today's work folder when the repo must not be touched. In chat, show only the verdict and the top 3 fixes, then the path. Also make a local HTML copy (big verdict, one card per finding) and open it in Chrome. Do not publish the page anywhere when the app is marked confidential.

The page holds, in this order:
1. Evidence used, and what could not be reached.
2. One verdict line that names the gap to fix first.
3. The run cards, as a table.
4. Findings. For each one: what is wrong, the proof (a card or `file:line`), how to fix it (the file and the change), the size (small, medium or large), and the question that re-tests it. Fix 1 is the gap to fix first. After it, rank by impact for the effort: wrong answers, then missing checks, then cost and speed.
5. The item table: item, score, what the score rests on.
6. Tokens: what this check used (the main session fills this in from the agent's usage; the scorer cannot see it), and the tokens per answer from the cards. The fix loop uses these to show a drop.
7. Skill notes: any pointer in this skill that did not resolve, and anything in it that was unclear or wrong. The skill's maintainer uses these to fix it.

No total and no percent: those belong to the full review. The main session then offers the full review.

## Step 6. Fix loop
Only when the user said files may be changed. Never deploy, and never change the live app, without the user's yes for that step.
1. Take the top finding. Make the one change.
2. Re-ask only the question on that finding's re-test line. Write a new card.
3. Compare the new card with the saved one: answer, match, tools, tokens, time.
4. Mark the finding on the page: fixed, not fixed, or worse. Then take the next finding.

Stop when the gap to fix first is closed, after 3 loops, or when two re-tests in a row show no gain. Then report.

## Keep it cheap
- One agent at most. A small app needs none: the main session scores.
- About 3 questions. A card captures everything, so nothing is asked twice.
- Cards and records first, then only the files they point to. Do not read whole reference files or the whole code.
- Reuse the last page. Re-test only what changed.
- The scorer batches its reads: several files in one step, about 15 tool steps in all. Every extra step sends the whole context again.
- Write the cost on every page. For scale: the first two code-only runs (2026-11-21) used about 126k and 129k agent tokens. The first run of this workflow, with 2 run cards, used about 133k in 27 tool steps. The cost has not dropped yet.
