# Step: ui (AI chat interface)

Reads `.crew/build.md` and `.crew/idea.md`. Writes the UI code and the done-file `.crew/ui.md` (screens, sizes checked, screenshots path).

## First, read

1. the file `ai-elements.md` in the `ai-agent-playbook` skill's references folder (installed next to this skill), section 1 and section 7. Follow them. Library: shadcn/ui AI Elements for new builds, wired to the AI SDK `useChat`. Use the Vercel AI Elements (npm `ai-elements`) only where the app already has it. Section 7 lists where a component default clashes with the playbook rules.
2. Confirm the current install command in the official AI Elements docs before you install anything. The docs change.

Read for detail only when needed: `ux-patterns.md`, `chat-interface.md`, `mobile.md` (same folder).

## Do this

### 1. Wireframe first

Before code, list each screen and its regions in plain text (for example: Chat screen: header, thread, input; Settings: list, detail). Show it to the user. Build only what is listed.

### 2. Look at real references and the user's taste

1. Ask the user once for inspiration: links, apps they like, a screenshot, or "none".
2. Check real screens on Pixlpin (pixlpin.com, 66K+ screens from top apps) for the main screen type (for example "AI chat", "finance dashboard", "onboarding").
   - If the Pixlpin MCP server is connected, ask it for 3 or 4 screens of that type. Use one request per screen type; the free plan allows 2 requests a day.
   - If it is not connected, offer the setup once (gate 1: it needs the user's own sign-in). The user runs: `claude mcp add --transport http --scope user pixlpin https://pixlpin.com/api/mcp`, then `/mcp`, picks pixlpin and signs in. Never sign in for the user.
   - If the user says no, browse pixlpin.com in the browser and look only, or use the user's own references.
3. From each reference take one idea (for example: one bright main button, quiet ones under it). Write the ideas and their sources in `.crew/ui.md`. Do not copy a screen, logo or brand.

### 3. Two mockups, the user picks one (gate 4)

Make two different mockups of the main screen as one static HTML file each in `.crew/mockups/` (A and B): different layout or visual direction, same content, both built from the wireframe and theme tokens. Screenshot each at 1280x800 and 375x812 and show the user all four images with one line on how A and B differ. Wait for the pick (A, B, or a mix with notes). Record the choice in `.crew/ui.md`, then build that direction.

### 4. Interactive components

Use AI Elements for: conversation and message, prompt input, tool and step rows, reasoning, sources, approvals (the app asks the end user before any write or spend). Install base components through the shadcn CLI as the docs say. Show state for loading, streaming, error and empty.

### 5. Color and design

- Use shadcn theme tokens (CSS variables) only. No hardcoded colors, no raw hex in components.
- Check text contrast against WCAG AA (4.5:1 body, 3:1 large text and icons).
- Support light and dark. Test both.

### 6. Layout rules (so nothing scatters)

- One fixed spacing scale and one size scale. Use only values from them.
- Use flex or grid with `gap`. Do not use margins to space siblings.
- Give components a min and max width. The chat column has a max width (about 48 to 72 rem).
- Breakpoints at 375, 768 and 1280 px. Use container queries where a component sits in different widths.
- Sidebars collapse to a sheet on small screens.
- No fixed pixel heights on content. Long text wraps. Tables scroll inside their card, not the page.

### 7. Verify at three sizes

Take screenshots at 375x812, 768x1024 and 1280x800 (Playwright or the agent's browser), in light and dark. Look for overlap, clipped text, scattered or empty regions, horizontal page scroll, low contrast. Fix each one and re-check before moving on. Save the screenshots under `.crew/screens/` and list them in `.crew/ui.md`.

## Rules

- Writes only inside the project folder and `.crew/`.
- Package installs are gate 3. Local dev commands need no ask.
- Say what was and was not checked. Mockups are for picking a direction, not proof the app works.
- Pixlpin and other references are for ideas only. Their screens belong to their owners.
