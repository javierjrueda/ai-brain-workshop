# Glossary

Every technical word in this workshop, in one line, with where to read more. Ask Claude about any of them: *"Explain MCP to me with an example from my work."*

| Word | Meaning | More |
|---|---|---|
| **Agent** | A model with tools and a goal that works in steps (plan, act, check) until the job is done | [00](base/00-how-ai-works.md) |
| **AGENTS.md** | Same as CLAUDE.md, for Codex and other tools. Usually a link (symlink) to CLAUDE.md | [04](base/04-how-a-brain-is-organised.md) |
| **API** | The door programs use to talk to a model or a service, without the app | [00](base/00-how-ai-works.md) |
| **API token** | A long password that lets one program use a service on your behalf. Not the same as *tokens* | [Superpowers 03](superpowers/03-api-tokens-and-env.md) |
| **Artifact** | A page or mini app Claude creates and publishes from the conversation | [Superpowers 07](superpowers/07-claude-artifacts.md) |
| **Brain** | A folder of Markdown files with your context, which Claude reads before working | [01](base/01-context-and-brain.md) |
| **Chat** | Talking to the model in a window: one question, one answer | [00](base/00-how-ai-works.md) |
| **Claude** | Anthropic's family of models, and the name of its apps | [00](base/00-how-ai-works.md) |
| **Claude Code** | Claude working inside a folder on your computer: reads, writes, runs programs | [03](base/03-claude-app-and-claude-code.md) |
| **CLAUDE.md** | The instructions file Claude reads first in a folder | [04](base/04-how-a-brain-is-organised.md) |
| **Codex** | OpenAI's equivalent of Claude Code. Reads AGENTS.md | [03](base/03-claude-app-and-claude-code.md) |
| **Commit** | A saved snapshot of your changes, with a sentence saying what changed | [Superpowers 02](superpowers/02-github.md) |
| **Connector** | A ready-made link between Claude and an app (calendar, email, Drive). Built on MCP | [03](base/03-claude-app-and-claude-code.md) |
| **Context** | Everything the model knows about your situation when it answers | [01](base/01-context-and-brain.md) |
| **Context window** | How much text the model can keep in view at once | [00](base/00-how-ai-works.md) |
| **Cowork** | A tab of the Claude desktop app for office tasks on your files, halfway between chat and Claude Code. The workshop skips it and uses Claude Code | [00](base/00-how-ai-works.md) |
| **DNS** | The internet's phone book: which name goes to which server | [Superpowers 06](superpowers/06-cloudflare-domain-and-tunnel.md) |
| **Domain** | Your own address on the internet, like `yourname.com` | [Superpowers 06](superpowers/06-cloudflare-domain-and-tunnel.md) |
| **`.env`** | The file where you keep API tokens, never uploaded | [Superpowers 03](superpowers/03-api-tokens-and-env.md) |
| **Git / GitHub** | Git keeps the history of a folder; GitHub stores it in the cloud | [Superpowers 02](superpowers/02-github.md) |
| **Hallucination** | When a model states something false with confidence. Why you always review | [00](base/00-how-ai-works.md) |
| **LLM** | Large Language Model: the kind of program behind Claude, GPT or Gemini | [00](base/00-how-ai-works.md) |
| **main / pull / push** | The official version / get the latest / send your changes | [Superpowers 02](superpowers/02-github.md) |
| **Markdown** | Plain text with `#` for headings and `-` for lists. Files end in `.md` | [02](base/02-markdown.md) |
| **MCP** | Model Context Protocol: a standard plug for adding tools to AI apps | [00](base/00-how-ai-works.md) |
| **Model** | The trained program that reads and writes. Same as LLM in this workshop | [00](base/00-how-ai-works.md) |
| **Permission mode** | How much Claude Code can do without asking you | [Superpowers 01](superpowers/01-claude-code-permissions.md) |
| **Prompt** | What you write to the model. A good one says what, for whom and in what format | [06](base/06-automate-a-boring-task.md) |
| **Repo (repository)** | A folder with history, usually on GitHub | [Superpowers 02](superpowers/02-github.md) |
| **Server** | A computer on the internet that is always on | [Superpowers 04](superpowers/04-hetzner-server.md) |
| **Skill** | A saved recipe (a Markdown file) that Claude can repeat | [04](base/04-how-a-brain-is-organised.md) |
| **Tailscale** | A private network that only your devices can join | [Superpowers 05](superpowers/05-tailscale.md) |
| **Tokens** | The pieces of words a model reads and writes; usage is counted in them | [00](base/00-how-ai-works.md) |
| **Tool** | An action the model can ask the app to perform (search, read a file, send to an app) | [00](base/00-how-ai-works.md) |
| **Transcript** | The text version of a meeting or voice note | [05](base/05-meetings-and-voice-notes.md) |
| **Tunnel** | A private connection from your server to Cloudflare, so the world can reach your app without open doors | [Superpowers 06](superpowers/06-cloudflare-domain-and-tunnel.md) |
| **Web app** | A website that you add to your phone's home screen and that opens like an app | [Superpowers 08](superpowers/08-web-app-on-your-iphone.md) |

🏠 [Back to start](README.md)
