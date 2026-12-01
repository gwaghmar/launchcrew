# Step: improve (self-improvement loop)

Runs after deploy, or when the user says "make it better". Three targets. Each is one loop: measure, pick the single top problem, change one thing, re-test, keep or revert, log. Done-file and round log: `.crew/improve.md`. Ask once up front for a token or cost budget for all rounds. Stop when it runs out.

## Stop rules

- Max rounds: ask once, default 3.
- Stop when a round makes nothing better.
- Stop when the budget runs out. Never loop on spending. If a round needs paid calls, stop and ask.

## Target 1: the app

1. Measure: read logs, user feedback, eval failures, audit log. Count the top failure types.
2. Pick the single top problem.
3. Add a failing eval for it first (`ai-agent-playbook` Build mode, evals part).
4. Change one thing. Re-run the evals.
5. Keep if the new eval passes and none broke. Otherwise revert.
6. Log: problem, change, result.

## Target 2: the UI

1. Measure: screenshots at 375x812, 768x1024, 1280x800, light and dark.
2. Pick the single worst layout or contrast problem.
3. Fix it using the rules in `steps/ui.md`. Re-take the screenshots.
4. Keep or revert. Log it.

## Target 3: this skill

1. After each run, append short lessons to `.crew/lessons.md`: what step confused the user, what was skipped, what failed, what was slow.
2. When the user asks, or after the last round, turn the lessons into concrete edits to the launchcrew step files. Show them as a diff.
3. Apply an edit only after the user says yes. Never edit the skill files without a yes.
4. Log what was applied.

## Rules

- One change per round. Re-test every change.
- Writes only inside the project and `.crew/`, plus skill edits the user approved.
- No secrets in logs. No real customer data in evals.
