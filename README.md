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

- 📅 *"Tell me who on my team attended at least 75% of this quarter's training sessions."*
- 🎓 *"Make me an Excel with every training course this year: person, course, date and hours, for the accountant."*
- 🤝 *"Who haven't I had a follow-up meeting with this month? Find me some slots."*
- 📄 *"Rank these CVs against the job offer and tell me why."*
- 🧠 *"Remember what we discussed with the bakery client? Pick it up, I have new feedback."*
- ✉️ *"Go through today's emails, sort them and draft the replies. Don't send anything."*

**You don't have to open or review your brain.** Claude reads and updates it for you; you just talk.

---

## Before the class

The workshop is two sessions of 2 hours: about 90 minutes of ideas and live demos, then 30 minutes with your own computer. Come ready so those 30 minutes are for your brain, not for installing:

- [ ] **A paid plan.** Claude Pro or higher to use Claude Code. If you'd rather start with ChatGPT, its Codex works with this repo too.
- [ ] **The Claude app installed** and signed in: <https://claude.ai/download>. Open the **Code** tab once to check it works.
- [ ] **This repo downloaded** (step 2 below).
- [ ] **A computer where you can install apps.** Many work laptops block it; if yours does, bring your personal one.

## Start in 5 steps

1. **Install Claude** on your computer: <https://claude.ai/download>. You need a paid plan (Pro or higher) to use Claude Code.
2. **Download this repo.** Green **Code → Download ZIP** button, then unzip it. (If you already use Git: `git clone` this repo.)
3. **Open the folder with Claude Code.** In the Claude app, go to the **Code** tab and choose the folder you just unzipped. (Codex works too: it reads `AGENTS.md`, which is the same file. You'll also see a **Cowork** tab: skip it, the workshop goes straight to Code.)
4. **Type:** `Hi, I want to start the workshop. Guide me.`
   Claude reads [`CLAUDE.md`](CLAUDE.md) and becomes your teacher.
5. **Do [exercise 1](base/exercises/01-introduce-yourself.md):** Claude interviews you and writes your first brain file.

---

## Two tracks

| | Track 1 · Base | Track 2 · Superpowers |
|---|---|---|
| **For** | Everyone | Whoever wants more independence |
| **Code** | None | None by you; Claude does the technical part |
| **When** | Session 1 (2 h) | Session 2 (2 h) and beyond |
| **You leave with** | A brain that knows you, and boring tasks turned into one sentence | Your brain backed up, your own apps running 24/7, on your phone |
| **Start** | [base/README.md](base/README.md) | [superpowers/README.md](superpowers/README.md) |

### Track 1 · Base 🧱

| Sheet | In one sentence |
|---|---|
| [00 · How AI works](base/00-how-ai-works.md) | Model, app, API, tools, MCP, agent, in plain words |
| [01 · Context and brain](base/01-context-and-brain.md) | Files that tell the AI who you are and how you work |
| [02 · Markdown](base/02-markdown.md) | Plain text with `#` for headings and `-` for lists |
| [03 · The Claude app and Claude Code](base/03-claude-app-and-claude-code.md) | Claude working inside a folder on your computer |
| [04 · How a brain is organised](base/04-how-a-brain-is-organised.md) | Signposts, a private folder and recipes ("skills") |
| [05 · Meetings and voice notes](base/05-meetings-and-voice-notes.md) | What's said becomes text, and enters the brain |
| [06 · Automate a boring task](base/06-automate-a-boring-task.md) | Data + rule + result, saved as a recipe |
| [07 · Recruiting with AI](base/07-recruiting-with-ai.md) | Screen CVs and find candidates; you decide and send |

Exercises: [1 Introduce yourself](base/exercises/01-introduce-yourself.md) · [2 With and without a brain](base/exercises/02-with-and-without-brain.md) · [3 From audio to brain](base/exercises/03-audio-to-brain.md) · [4 Get rid of a boring task](base/exercises/04-automate-a-boring-task.md) · [5 Screen CVs](base/exercises/05-screen-cvs.md) · [6 LinkedIn candidates](base/exercises/06-linkedin-candidates.md) · [7 Your project as a company](base/exercises/07-your-project-as-a-company.md) · [8 Your personal newsletter](base/exercises/08-weekly-sources-digest.md) · [9 AI radar](base/exercises/09-ai-radar.md) · [10 Email manager](base/exercises/10-email-manager.md) · [11 LinkedIn posts](base/exercises/11-linkedin-posts.md) · [12 Personal AI tutor](base/exercises/12-personal-ai-tutor.md)

### Track 2 · Superpowers ⚡

| Tutorial | In one sentence |
|---|---|
| [01 · Claude Code and permissions](superpowers/01-claude-code-permissions.md) | Decide what Claude can do alone and what it must ask |
| [02 · GitHub: main, pull, push](superpowers/02-github.md) | Your brain in a private repo, with history |
| [03 · API tokens and `.env`](superpowers/03-api-tokens-and-env.md) | Keys that let Claude use other services, kept safe |
| [04 · Hetzner](superpowers/04-hetzner-server.md) | Rent a server; Claude sets it up |
| [05 · Tailscale](superpowers/05-tailscale.md) | A private network: only your devices get in |
| [06 · Cloudflare](superpowers/06-cloudflare-domain-and-tunnel.md) | Your own domain, DNS and a tunnel to the world |
| [07 · Claude Artifacts](superpowers/07-claude-artifacts.md) | Instant mini apps, shareable inside your organization |
| [08 · A web app on your iPhone](superpowers/08-web-app-on-your-iphone.md) | A tool or a blog with its own icon on your phone |
| [09 · Challenge](superpowers/09-challenge-make-it-an-app.md) | Turn one of your tasks into an app you use daily |
| [10 · Your brand's website and email](superpowers/10-your-brand-web-and-email.md) | Website, email on your domain and newsletter for a new brand |

### Words and resources 📚

- [Glossary](glossary.md): every technical word in one line.
- [Resources](resources.md): official docs, free courses and where to get your work checked.

---

## What's in here

```
ai-brain-workshop/
├── README.md        ← you are here
├── CLAUDE.md        ← instructions that turn Claude into your teacher
├── AGENTS.md        ← link to CLAUDE.md, so Codex reads the same
├── .env.example     ← template for your keys (Track 2)
├── glossary.md      ← every technical word in one line
├── resources.md     ← where to keep learning
├── brain/           ← YOUR brain: an empty template to fill in
│   ├── CLAUDE.md    ← the brain's map and rules (+ AGENTS.md link)
│   ├── about-me.md, my-work.md, sources.md
│   ├── projects/, clients/, meetings/
│   ├── personal/    ← private, never uploaded
│   └── .claude/skills/meeting-to-brain/
├── base/            ← Track 1: sheets, exercises and worked examples
├── superpowers/     ← Track 2: step-by-step tutorials
└── demo/            ← the "from audio to brain" demo
```

## Three rules

1. **The brain is written in English.** You don't read the brain files, the AI does. Talk to it in your language; it writes and saves in English.
2. **Never upload secrets.** Passwords and API tokens go in a `.env` file, which this repo already protects ([Track 2, tutorial 03](superpowers/03-api-tokens-and-env.md)). Data about other people (team, candidates, clients) stays in `brain/personal/` or off the brain.
3. **Claude prepares, you send.** Emails, messages and invitations are always drafts you review first.

---

Made with care for people who aren't technical (yet). If something doesn't make sense, ask Claude: *"Explain this to me like I'm 10."*
