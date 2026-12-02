# 04 · How a brain is organised

**In one sentence:** a brain is folders of Markdown files, where each important folder has a `CLAUDE.md` that works as its signpost.

**Comparison:** an office building. The lobby has a map (the root `CLAUDE.md`), each floor has its own sign by the lift (a folder's `CLAUDE.md`), and there's a locked room only you can enter (`personal/`).

```mermaid
flowchart TB
    R["📍 brain/CLAUDE.md<br/>the map and the rules"]
    R --> A["about-me.md"]
    R --> W["my-work.md"]
    R --> P["projects/"]
    R --> C["clients/<br/>📍 CLAUDE.md"]
    R --> M["meetings/"]
    R --> X["🔒 personal/<br/>never uploaded"]
    C --> C1["example-client/<br/>📍 CLAUDE.md"]
    C1 -. "link" .-> P
    C1 -. "link" .-> M
    C1 -. "breadcrumb" .-> X
```

## 1. CLAUDE.md in every important folder
- The root `CLAUDE.md` is the map: what each folder is for and the general rules.
- A folder's `CLAUDE.md` holds the rules for that folder only (for example, "one folder per client, no prices here").
- Claude reads the root one when it starts and a folder's one when it works inside that folder. So instructions stay short and close to where they apply.

## 2. AGENTS.md: the same file for Codex
Claude Code reads `CLAUDE.md`. Codex (and other AI tools) read `AGENTS.md`. Instead of keeping two copies, `AGENTS.md` is a **link** (a "symlink") to `CLAUDE.md`. Edit one, both are updated.

To create one, ask Claude: *"Create AGENTS.md as a symlink to CLAUDE.md in this folder."*

## 3. Files link to each other
A client links to its project; the project links to its meetings. Relative links like `[project](../../projects/example-project/README.md)` let the AI (and you, on GitHub) follow the trail instead of searching.

## 4. Privacy levels and breadcrumbs
- **Shared:** everything you'd be fine showing a colleague.
- **Personal (`personal/`):** prices, contacts, salaries, health. It's in `.gitignore`, so it never leaves your computer.
- When something sensitive is moved to `personal/`, a single **breadcrumb** line stays behind: `> Private details: see personal/clients/acme.md`. The AI knows it exists and where, without the data being shared.

When a brain grows into a team brain, the same idea scales: separate private repos for sensitive areas (sales, management), each with its own access.

## 5. Skills: recipes the AI can repeat
A skill is a Markdown file in `.claude/skills/<name>/SKILL.md` that describes how to do a task step by step. This brain ships with one, [`meeting-to-brain`](../brain/.claude/skills/meeting-to-brain/SKILL.md). Once a task works, say: *"Turn what we just did into a skill."*

⬅️ [03 · The Claude app](03-claude-app-and-claude-code.md) · ➡️ [05 · Meetings and voice notes](05-meetings-and-voice-notes.md)
