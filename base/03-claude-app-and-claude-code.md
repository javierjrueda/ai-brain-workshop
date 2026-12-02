# 03 · The Claude app and Claude Code

**In one sentence:** Claude Code is Claude working **inside a folder on your computer**: it reads your files, creates new ones (Excel, Word, Markdown) and changes them.

**Comparison:** regular chat is an advisor on the phone. Claude Code is an assistant sitting at your desk, with access to the folder of papers you hand them.

```mermaid
flowchart LR
    subgraph CHAT["💬 Chat"]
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
1. Download the app: <https://claude.ai/download> and sign in. Claude Code needs a paid plan (Pro or higher).
2. Open the **Code** tab.
3. Choose a folder (for example, this workshop folder).
4. Talk normally: *"Read my brain and tell me what's missing."*

> 💡 The app also has a **Cowork** tab: Claude doing office tasks on your files, with no commands in sight. It's a good door for no-code work; this workshop uses the Code tab. See [sheet 00](00-how-ai-works.md#chat-cowork-and-claude-code).

> 📸 **What you see:** on the left, your conversations. In the middle, a big text box. Above or below it, the name of the folder Claude is working in. If the folder name is wrong, Claude can't see your brain.

## "Code" doesn't mean programming
The name scares people. In this workshop you never write code. Claude Code is simply the version of Claude that can touch files. When it needs a small program to make an Excel file, it writes it and runs it for you.

## CLAUDE.md: the folder's instructions
If the folder has a file called `CLAUDE.md`, Claude reads it first, every time. That's where the folder tells it **how** to behave. This workshop has one that turns Claude into your teacher. Your brain has another one with its map and rules.

## Connectors: your calendar and email
Connectors let Claude read your calendar, email or shared drive (for example Google Calendar, Gmail or Drive). In a Code session, click the **+** button next to the text box to add one. Then Claude can read that data directly: *"Check my calendar and tell me who I haven't met with this month."* Your company may need to allow it first.

## When Claude asks for permission
Before it changes a file or runs something, Claude asks. Read the request:
- If it makes sense, accept.
- If you don't understand it, ask: *"What exactly are you going to do, in simple words?"*
- If you want it to stop asking for the same thing, that's a superpower: [Track 2, tutorial 01](../superpowers/01-claude-code-permissions.md).

## Where files end up
Everything Claude creates goes into the folder you chose. Ask *"Open the Excel you just made"* or *"Show me the folder in Finder"* if you can't find something.

> 💡 Codex (by OpenAI) works in a similar way and reads `AGENTS.md`. The brain works for both, because it's just text files.

⬅️ [02 · Markdown](02-markdown.md) · ➡️ [04 · How a brain is organised](04-how-a-brain-is-organised.md)
