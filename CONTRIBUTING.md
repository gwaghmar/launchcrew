# Contributing

Thanks for helping. The skill is only as good as its sources, so most contributions are a new rule with a dated source, or a fix to an existing one.

## Propose a rule

Open a "Rule proposal" issue first. Give:

1. The rule in one or two plain sentences.
2. Source URL.
3. Source date (published or last updated) and the date you read it.
4. Trust label.
5. Where it belongs: which file in `references/`, and whether it should join the ranked core rules in `SKILL.md`.
6. Any existing rule it conflicts with.

Sources must be dated in the 30 days before the research date, unless you are fixing or clarifying an existing rule.

## Trust labels

Use the labels in `references/sources.md`:

- official lab guidance: first party engineering blog or docs from a model lab
- official doc / standards body / regulator: product docs, OWASP, legal text
- vendor: a company blog that also sells a product. Direction, not proof
- single blogger: one person's opinion. Vocabulary, not evidence
- investor report: market data with portfolio bias
- older: written before LLM agents. Principles transfer, specifics do not

On a clash, official sources beat vendor and blogger posts. Add exactly one "Conflict:" line in the rule's home file that says which side wins and why.

## Writing rules

- Plain words, short lines, no hype.
- No em dashes anywhere in Markdown. CI fails on them.
- Do not invent numbers. If a source does not give one, say so and add it to "Known gaps".
- Add every new source to `references/sources.md` and update any counts you change (rules, items, sections, evals).

## Run the evals

The evals test the skill itself. They are in `evals/`:

- `evals/evals.json`: eval 1 is a Quick check on a live app, eval 2 is the plain "make the AI answer better" request, eval 3 is a routing test over 8 requests.
- `evals/trigger-queries.json`: requests used to test when the skill starts.

Run the eval that fits your change: pointer and row-count checks always, the trigger test if you edit the `description`, eval 3 if you change mode routing, eval 1 if you change the Quick check path. Evals 1 and 3 are expensive in tokens, so run them only for their own path. Paste the result in your pull request.

## Local checks

CI runs three checks. Run the same ones before you push:

```sh
python3 -c "import json,glob;[json.load(open(f)) for f in glob.glob('**/*.json',recursive=True)]"
grep -rn --include='*.md' $(printf '\342\200\224') . && echo "em dash found"
```

Then confirm every `references/*.md` path mentioned in `SKILL.md` exists.

## Pull requests

Use the template. One topic per pull request.
