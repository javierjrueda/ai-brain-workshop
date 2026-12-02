# 00 · How AI works: the words you'll hear

**In one sentence:** a **model** is the brain that writes and reasons; the **app** is the window you talk to it through; **tools** are the hands it uses to touch your files and apps; **your context** is what makes it useful to you.

```mermaid
flowchart LR
    Y["🙋 You"] --> A["💬 Claude app<br/>(chat, Cowork, Code)"]
    A -- "API" --> M["🧠 Model<br/>(the LLM)"]
    M -- "asks to use" --> T["🔧 Tools<br/>built-in + MCP"]
    T --> F["📁 Your files and brain<br/>📅 calendar · ✉️ email<br/>🎨 Blender, Rhino…"]
    F -. "results" .-> M
```

## The words, with a comparison each

| Word | What it is | Comparison |
|---|---|---|
| **LLM / model** | A program trained on a huge amount of text that predicts the next words. That's enough for it to write, summarise, reason and code. Claude, GPT and Gemini are model families. | A very well-read new colleague with no memory of you |
| **Chat app** | The window where you talk to the model: claude.ai, the desktop app, the phone app | The phone you call that colleague on |
| **API** | The door that *programs* use to talk to the model, without the app. Paid per use, with a key ([API token](../superpowers/03-api-tokens-and-env.md)) | The restaurant's back door for delivery apps; the dining room is the chat app |
| **Tokens** | The small pieces of words the model reads and writes. Prices and limits are counted in tokens | Syllables on a taxi meter |
| **Context window** | How much text the model can keep in view at once: the conversation, the files it read, your brain | The size of its desk. When the desk is full, older papers fall off |
| **Tool** | An action the model can ask the app to do: search the web, read a file, check your calendar | The colleague's hands |
| **MCP** | A standard plug for adding tools to an AI app. Each **MCP server** is a box of tools: one for Gmail, one for Blender, one for your CRM. The **connectors** in the Claude app are MCP | A USB-C port: one shape, many devices |
| **Agent** | A model with tools and a goal, working in a loop: plan, act, check the result, repeat until done | Asking for advice vs sending someone on an errand |

## Why MCP counts as a tool
The model on its own can only write text. It can't open Blender or read your inbox. An MCP server gives it new actions, like "create a cube" or "list today's emails", and the app runs them when the model asks (and when you allow it).

## Chat, Cowork and Claude Code
All three are the same Claude, in the same desktop app, with different reach:

| | Chat | Cowork | Claude Code |
|---|---|---|---|
| **What it touches** | Only what you paste or upload, plus connectors | A folder on your computer and your connected apps | A folder on your computer, and it can run programs |
| **Best for** | Questions, drafts, thinking out loud | Office work in several steps, with no terminal: organising files, creating documents | Your brain, files, Excel reports, building apps |
| **Comparison** | An advisor on the phone | An assistant at your desk who uses your office tools | The same assistant, who can also build things |

Cowork brings the agent abilities of Claude Code to office work, and it's the simplest door if you never want to see a command. Both need a paid plan. This workshop uses **Claude Code** ([sheet 03](03-claude-app-and-claude-code.md)) as the main path, because it reads the brain's instructions and can also build apps later. Free course: [Introduction to Claude Cowork](https://anthropic.skilljar.com/introduction-to-claude-cowork).

## Chat vs agent in practice
- **Chat:** *"Give me a recipe with what's in my fridge."* One question, one answer.
- **Agent:** *"Check my calendar, find who I haven't met this month, propose slots and draft the invitations."* Several steps, with tools, until the job is done. You review at the end.

## It can be wrong
A model writes what sounds most likely, so sometimes it states something false with total confidence (a *hallucination*). Ask for sources, check anything important, and review before anything leaves your hands.

## What the model doesn't know
The model already knows a lot about the world. It knows nothing about **you**. Everything else in this workshop is about giving it that context: [01 · Context and brain](01-context-and-brain.md).

More words: [glossary](../glossary.md).

🏠 [Track 1](README.md) · ➡️ [01 · Context and brain](01-context-and-brain.md)
