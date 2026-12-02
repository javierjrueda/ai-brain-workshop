# My Brain

This folder is my brain: the context an AI reads before working with me.
Launch `claude` (or `codex`) from this folder so it loads these instructions.
`AGENTS.md` is a link to this same file, so Claude Code and Codex read the same rules.

## Who you are helping

Read [about-me.md](./about-me.md) first. Address me by my first name and follow
the preferences written there.

## Layout

```
CLAUDE.md        this file: the map and the rules (AGENTS.md links here)
about-me.md      who I am and how I like to work
my-work.md       services, tools and recipes for recurring tasks
sources.md       what I read and follow
projects/        one folder per project, each with its own README.md
clients/         one folder per client, each with its own CLAUDE.md
meetings/        one summary per meeting or voice note
personal/        PRIVATE: local only, never uploaded (see .gitignore)
.claude/skills/  reusable recipes ("skills") that Claude can run
```

Each folder can have its own `CLAUDE.md` with rules for that folder. Read it
before working inside the folder.

## Privacy levels

| Level | Lives in | Who sees it |
|---|---|---|
| **Shared** | everything except `personal/` | Me, and anyone I share the repo with |
| **Personal** | `personal/` | Only me, never uploaded |

**Writing rule:** passwords and API tokens go in `.env`, never here. Salaries,
health, private contact details and anything I would not show a colleague go
in `personal/`. When you move a sensitive piece there, leave one line in its
place pointing to it, for example:

`> Private details: see personal/clients/example-client.md`

## Conventions

- **Every file is written in English, always.** Reply to me in my language.
- Keep files short and factual. Dates as `YYYY-MM-DD`.
- Link related files with relative links, for example `[project](./projects/example-project/README.md)`, so you can follow the trail.
- When you learn something lasting (a decision, a preference, how a task is done), propose saving it in the right file and show the change.
- Never invent facts. Unknown means `TODO` or a question.
- Never delete content without asking.
- Never send anything to another person without my review.
