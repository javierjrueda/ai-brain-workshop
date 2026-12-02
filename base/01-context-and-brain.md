# 01 · Context and brain

**In one sentence:** a brain is a set of files that tell the AI who you are, what you do and how you work.

**Comparison:** it's the briefing you give a new intern on day one. Without it, the intern is smart but knows nothing about you. With it, they get things right.

```mermaid
flowchart TB
    subgraph WITHOUT["❌ Without context"]
      Q1["'Write me a post'"] --> R1["Generic post<br/>that fits anyone"]
    end
    subgraph WITH["✅ With a brain"]
      Q2["'Write me a post'"] --> B["📁 about-me.md<br/>📁 my-work.md<br/>📁 projects/"] --> R2["A post with your tone,<br/>your clients and your project"]
    end
```

## Why it works
- AI already knows a huge amount about the world. What it does **not** know is your stuff.
- Every new chat starts from zero. The brain means it doesn't.
- The more precise the brain, the less you have to explain each time.

## What goes in a brain
- Who you are and how you like to work → `about-me.md`
- What you do, for whom, with which tools, and how you do recurring tasks → `my-work.md`
- What you read and follow → `sources.md`
- Your projects, with decisions and tasks → `projects/`
- What gets said in meetings → `meetings/`

## The trick: the brain grows by itself
You don't have to write it all today, and you don't have to read it. Whenever you talk to Claude, say: *"Save this in my brain."* Next time, just ask: *"Remember what we said about X? Let's pick it up."*

⬅️ [00 · How AI works](00-how-ai-works.md) · ➡️ [02 · Markdown](02-markdown.md)
