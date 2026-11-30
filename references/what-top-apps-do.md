# What top AI apps do

Source: a16z Top 100 Gen AI Consumer Apps, 6th edition (a16z, Mar 2026, investor report). Data: SimilarWeb web visits and Sensor Tower mobile MAU, Jan 2026. The article gives no builder advice; the lessons below are inferences from its findings. a16z has portfolio interests. Rank lists and market-share figures were left out: they do not help build or review an app.

## Findings that carry a lesson (a16z, Mar 2026)
1. The ranking now includes products where gen AI is core (Canva, CapCut, Notion, Grammarly). "AI-first vs everyone else" no longer holds.
2. Context compounds and connectors lock in. The more the assistant knows about you, the more you rely on it. ChatGPT lists about 220 apps, Claude about 160 connectors plus about 50 community MCP servers, with only about 11% overlap.
3. Where giants bundle a creative feature (image, now video), standalone traffic shrinks. Music and voice tools held their place.
4. Agents: vibe-coding tools retain technical users, not mainstream ones. OpenClaw hit 68K GitHub stars but needs a terminal, so setup visits stayed flat.
5. AI moves off the browser: Claude Code reached $1B annualized in six months; the Codex Mac app has 2M weekly actives. Web rankings undercount real use.
6. A viral launch alone fails: Sora spent 20 days atop the US App Store, then fell off the mobile list.
7. AI inside an existing product pays: Notion AI attach went from 20% to over 50% in a year, about half its ARR.

## Lessons for builders (inferences)
- Build around accumulated user context and integrations; switching cost is the moat.
- Pick a niche the giants have not bundled, or serve a community with opinionated features.
- Ship where users already are: messaging apps, Excel, PowerPoint, Chrome.
- Make agents installable without a terminal; this is the open gap.
- Track attach rate and ARR share for AI inside an existing product.
- Plan for fast model swaps.
- Do not count on a viral launch for retention.
- Do not compete head-on with ChatGPT or Gemini on general image generation.

## Tie-in to the other files
- "Context compounds" matches Anthropic's durable-state rule: keep user state outside the window and reload it (harness-and-loop.md, section 3). Govern it as user memory (memory-and-privacy.md).
- Connector lock-in matches good tool design: distinct, well-described tools users trust (tools.md).
