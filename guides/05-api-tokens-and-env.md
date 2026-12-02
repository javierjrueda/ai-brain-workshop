# 05 · API tokens and environment variables (.env)

**API token, in one sentence:** a long password that lets **one app talk to another** (for example, your agent with your calendar or a transcription service).

**Comparison:** the key to a mailbox. Whoever has it gets in. That's why you don't leave it lying around.

**`.env`, in one sentence:** a separate file where you keep those keys, away from what you share.

**Comparison:** the safe, not the sticky note on your screen.

```mermaid
flowchart LR
    subgraph REPO["📁 Your folder"]
      direction TB
      A["brain/ ✅ gets uploaded"]
      B["guides/ ✅ gets uploaded"]
      E["🔐 .env ❌ NEVER uploaded"]
    end
    G[".gitignore<br/>'ignore .env'"] -.-> E
    REPO -- push --> GH["☁️ GitHub"]
```

## What a `.env` looks like

```
OPENAI_API_KEY=sk-abc123...
NOTION_TOKEN=secret_xyz...
```

One line per key: `NAME=value`. No spaces, no quotes.

## The 4 rules
1. **Keys go in `.env`.** Never in the brain, never in a public chat, never in a screenshot.
2. **`.env` goes in `.gitignore`** so GitHub doesn't upload it. This repo already does that.
3. **If a key leaks, replace it** (on the service's website: "revoke" or "regenerate").
4. **One key per use**, so if one leaks you only replace that one.

## How to ask Claude
*"I need to store my API key for X. Create the .env file and check it's in .gitignore. I'll paste the key into the file myself."*

⬅️ [04 · GitHub](04-github.md) · ➡️ [06 · Meeting transcripts](06-meeting-transcripts.md)
