# 04 · GitHub without fear: main, pull, push

**In one sentence:** a **repo** is a folder with history, saved in the cloud. GitHub is the website where repos live.

**Comparison:** Google Drive with a time machine. You can go back to any earlier version.

## Just three words

| Word | What it means | Comparison |
|---|---|---|
| **main** | The good, official version | The final document |
| **pull** | Bring the latest changes from the cloud to your computer | Sync to get the latest |
| **push** | Send your changes to the cloud | Save to the cloud |

```mermaid
flowchart LR
    PC["💻 Your computer<br/>(your copy)"] -- "push ⬆️<br/>send my changes" --> GH["☁️ GitHub<br/>main"]
    GH -- "pull ⬇️<br/>get the latest" --> PC
```

One bonus word: **commit** = a snapshot of your changes with a sentence explaining what changed. You commit, then push.

## Public or private
- **Public:** everyone can see it. Like this workshop repo.
- **Private:** only you (and whoever you invite). **Your brain should be private.**

## You don't have to learn commands
Ask Claude:
- *"Save my changes and push them to GitHub"* → commit and push.
- *"Get the latest from GitHub"* → pull.
- *"Create a private repo on my GitHub with this folder."*

The first time, Claude will help you connect your GitHub account (or use the **GitHub Desktop** app, which does the same with buttons).

⬅️ [03 · Claude Code](03-claude-code.md) · ➡️ [05 · API tokens and .env](05-api-tokens-and-env.md)
