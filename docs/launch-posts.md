# Launch post drafts

Drafts for the owner to review and send himself. Nothing has been posted. Check every claim against the README first. No users, stars or results are claimed, because there are none yet.

## X thread (5 posts)

1.
I wrote a Claude Code skill called launchcrew. Type `/launchcrew build a finance Q&A agent on our ERP` and it takes the idea from an access check to a deployed app. Free, MIT. https://github.com/gwaghmar/launchcrew

2.
It asks one question: personal, small business or enterprise. Then it runs that lane in order. Enterprise is discover, idea, connect, prototype, gate, build, ui, evals and audit, launch check, deploy.

3.
It stops in four places. Permission for each discovery channel, login or outside account. The choice after the prototype: test with users or build. Installs, deploys and spending. The UI mockup pick. A yes covers only that gate.

4.
Discovery only reads. It asks before it checks your CLI, browser, MCP servers or Outlook. It masks IDs and never writes secrets to disk. Progress is saved in `.crew/`, so you can stop and pick up later.

5.
Not done yet: the Python lane is planned, and build is TypeScript only (Next.js, shadcn/ui, AI SDK). Only Claude Code is tested. I have no measured results on time saved. The README says so. Feedback and lane ideas welcome.

## LinkedIn post

I work on finance systems. I keep seeing the same thing: someone has a good idea for an AI app on company data and a coding agent, then loses weeks on everything around the code. Which systems can I reach? Who approves access? What do I test first? How do I deploy it safely?

I wrote a free, open source Claude Code skill called launchcrew for that. You type one command, for example `/launchcrew build a finance Q&A agent on our ERP`. It asks if the app is personal, small business or enterprise, then runs the steps: a read-only access scan, idea questions that push back, how to connect each system, a small prototype, the build, a chat UI and deploy.

It stops at four gates: permissions, the choice after the prototype, installs and deploys, and the UI pick. Everything else runs on its own. Progress is saved, so you can resume.

It is early. There is no Python lane, only Claude Code is tested, and I have no measured results yet. If you build internal AI apps, tell me which step is missing.

https://github.com/gwaghmar/launchcrew

## Show HN

Title:

Show HN: launchcrew, one Claude Code command from idea to a deployed internal AI app

First comment:

I built this because the code is rarely the slow part of an internal AI app. The slow parts are finding out what you can reach, getting access approved, deciding what to test before building, and deploying without surprising anyone.

launchcrew is a Claude Code skill. `/launchcrew <what I want>` asks one question (personal, small business or enterprise), then runs that lane's steps from markdown files. It reads only the file for the current step. State is written to `.crew/`, so a second run resumes at the first missing step.

Discovery only reads and asks before each channel. It stops at four gates: discovery permissions, test or build after the prototype, installs and deploys, and the UI mockup pick. Build is Next.js, TypeScript, shadcn/ui and the AI SDK, with spend caps and an audit log. Audit and launch check call a second skill in the repo, ai-agent-playbook.

Not done: no Python lane, no starter repo (the build step writes the app from instructions and current docs), and only Claude Code is tested. I have no measured results, and the README demo is labelled illustrative. I want to know where the gates are in the wrong place.

https://github.com/gwaghmar/launchcrew

## r/ClaudeAI

Title: I made a free skill that takes an AI app idea from access check to deploy (/launchcrew)

Body:

I made launchcrew, a Claude Code skill, MIT licensed. You type `/launchcrew <what you want>`. It asks one question (personal, small business or enterprise) and runs the steps for that lane.

Personal: idea, build, ui, deploy to Vercel. Small business: adds a connect step for the systems you name. Enterprise: adds a read-only discovery step, a prototype with a test-or-build decision, evals and audit, and a launch check.

How it behaves:
- It reads only the file for the step it is on, so context stays small.
- It saves progress in `.crew/` and resumes when you run it again.
- It asks before each discovery channel, any login, installs, deploys and spending.
- It builds Next.js, TypeScript, shadcn/ui and the AI SDK.

Not done: the Python lane, a starter repo, and testing on other agents (the install script has a `--host` option, but only Claude Code is tested). There are no measured results yet.

Install: `git clone https://github.com/gwaghmar/launchcrew && sh launchcrew/install.sh`

If you try it, tell me where it stopped when it should not have, or did not stop when it should.
