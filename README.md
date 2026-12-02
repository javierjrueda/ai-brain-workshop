# Create your AI Brain 🧠

Material for the **"Create your AI Brain"** workshop: how to give AI the context it's missing so it can really work with you.

> **The idea in one sentence:** AI is already very smart. The only thing it's missing is **your context**.
> A *brain* is a folder on your computer with text files that Claude reads before it starts working.

```mermaid
flowchart LR
    A["🗣️ You<br/>(notes, meetings, ideas)"] --> B["📁 Your brain<br/>(.md files)"]
    B --> C["🤖 Claude<br/>reads the brain"]
    C --> D["✨ Answers that sound<br/>like someone who<br/>knows you"]
    D -. "learns and updates" .-> B
```

You don't need to know how to code. This repo is designed so you open it with Claude and **Claude becomes your teacher**. You can talk to Claude in any language.

## What is this for if I'm not technical?

To take work off your plate just by talking normally. Real examples from people who don't code:

- 📅 *"Tell me who on my team attended at least 75% of this quarter's classes."*
- 🎓 *"Make me a table of every training course this year: person, course, date and hours, so I can send it to the accountant."*
- 🤝 *"Who haven't I had a follow-up meeting with this month? Find me some slots."*
- 📄 *"Rank these CVs against the job requirements and tell me why."*
- 🧠 *"Remember what we discussed with client X? Pick it up again, I have new feedback."*

**You don't have to open or review your brain.** Claude reads and updates it for you; you just talk to it. Websites, servers and apps are an optional extra for those who want to go further.

---

## Start in 5 steps

1. **Install Claude** on your computer: <https://claude.ai/download>. You need a paid plan (Pro or higher) to use Claude Code.
2. **Download this repo.** Green **Code → Download ZIP** button, then unzip it. (If you already use Git: `git clone` this repo.)
3. **Open the folder with Claude Code** (or Codex: it reads `AGENTS.md`, which is the same file). In the Claude app, go to the *Code* tab and choose the folder you just downloaded.
4. **Type:** `Hi, I want to start the workshop. Guide me.`
   Claude will read [`CLAUDE.md`](CLAUDE.md) and know what to do.
5. **Do [exercise 1](exercises/01-introduce-yourself.md):** Claude interviews you and writes your first brain file.

---

## What's in here

```
ai-brain-workshop/
├── README.md        ← you are here
├── CLAUDE.md        ← instructions that turn Claude into your teacher
├── AGENTS.md        ← link to CLAUDE.md, so Codex reads the same
├── brain/           ← YOUR brain: an empty template to fill in
│   ├── CLAUDE.md    ← the brain's map and rules (+ AGENTS.md link)
│   ├── about-me.md
│   ├── my-work.md
│   ├── sources.md
│   ├── projects/
│   ├── clients/     ← each client folder has its own CLAUDE.md
│   ├── meetings/
│   ├── personal/    ← private, never uploaded
│   └── .claude/skills/meeting-to-brain/
├── guides/          ← the Lego pieces, explained with drawings
├── exercises/       ← exercises from easy to hard, with ready-to-paste prompts
└── demo/            ← the "from audio to brain" demo
```

## The Lego pieces 🧱

Each piece on a short sheet, with a drawing and an everyday comparison. That's all you need to get started.

| Piece | In one sentence | Sheet |
|---|---|---|
| Context / brain | Files that tell the AI who you are and how you work | [01](guides/01-context-and-brain.md) |
| How a brain is organised | CLAUDE.md signposts, AGENTS.md links, private folder, skills | [09](guides/09-how-a-brain-is-organised.md) |
| Markdown | Plain text with `#` for headings and `-` for lists | [02](guides/02-markdown.md) |
| Claude and Claude Code | AI working inside a folder on your computer | [03](guides/03-claude-code.md) |
| GitHub: main, pull, push | A folder with history, saved in the cloud | [04](guides/04-github.md) |
| API tokens and `.env` | Keys that let one app talk to another, and where to keep them | [05](guides/05-api-tokens-and-env.md) |
| Meeting transcripts | Turning what's said into text so it enters the brain | [06](guides/06-meeting-transcripts.md) |
| *(Optional)* Hetzner, Cloudflare, Tailscale | Your own computer on the internet, with a domain and a key | [07](guides/07-servers-and-domains.md) |
| *(Optional)* Web apps and Artifacts | Your own apps, on your phone or shared | [08](guides/08-web-apps-and-artifacts.md) |

## Exercises

| # | Exercise | Level |
|---|---|---|
| 1 | [Introduce yourself to the AI](exercises/01-introduce-yourself.md) | 🟢 |
| 2 | [Same question, with and without a brain](exercises/02-with-and-without-brain.md) | 🟢 |
| 3 | [Your first repo (private)](exercises/03-your-first-repo.md) | 🟡 |
| 4 | [From audio to brain](exercises/04-audio-to-brain.md) | 🟡 |
| 5 | [Get rid of a boring task](exercises/05-automate-a-boring-task.md) | 🟢 |
| 6 | [Your project as a company](exercises/06-your-project-as-a-company.md) | 🟡 |
| 7 | [Weekly digest of your sources](exercises/07-weekly-sources-digest.md) | 🟡 |
| 8 | [AI radar for your field](exercises/08-ai-radar.md) | 🟠 |
| 9 | [Challenge: turn it into an app](exercises/09-challenge-make-it-an-app.md) | 🔴 |

## One important rule: the brain is written in English 🇬🇧

You don't read the brain files, the AI does, and it's trained mostly in English. **You can talk to it in your language; it writes and saves in English.**

## And another rule: never upload secrets 🔐

Passwords, API tokens and private data do **not** go in the brain if you're going to share it. They go in a `.env` file, which this repo already protects. Read [sheet 05](guides/05-api-tokens-and-env.md).

---

Made with care for people who aren't technical (yet). If something doesn't make sense, ask Claude: *"Explain this to me like I'm 10."*
