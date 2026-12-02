# 03 · Claude and Claude Code

**In one sentence:** Claude Code is Claude working **inside a folder on your computer**: it reads your files, creates them and changes them.

**Comparison:** regular chat is an advisor on the phone. Claude Code is an assistant sitting at your desk with access to your papers, who can also build things.

```mermaid
flowchart LR
    subgraph CHAT["💬 Chat (claude.ai)"]
      direction TB
      c1["You paste text"] --> c2["It answers"]
    end
    subgraph CODE["🛠️ Claude Code"]
      direction TB
      k1["Opens your folder"] --> k2["Reads the brain"] --> k3["Creates and edits files"]
    end
    CHAT -. "same Claude,<br/>more superpowers" .-> CODE
```

## How to start
1. Download the app: <https://claude.ai/download>
2. Go to the **Code** tab.
3. Choose a folder (for example, this repo).
4. Talk normally: *"Read my brain and tell me what's missing."*

## CLAUDE.md: the folder's instructions
If the folder has a file called `CLAUDE.md`, Claude always reads it first. That's where you tell it **how** to behave in that folder. This repo has one that asks it to be your teacher.

## Connectors
In the Claude app (Settings → Connectors) you can connect your calendar, email or Drive. Then Claude can read that data directly: *"Check my calendar and tell me who I haven't met with this month."*

## Permissions
Claude asks before changing files or running things. Read the request and accept if it makes sense. If you don't understand it, ask: *"What exactly are you going to do?"*

> 💡 Codex (by OpenAI) works in a similar way. The brain works for both, because it's just text files.

⬅️ [02 · Markdown](02-markdown.md) · ➡️ [04 · GitHub](04-github.md)
