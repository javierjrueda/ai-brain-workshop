# 01 · Claude Code and permissions

**In one sentence:** Claude asks before it changes files or runs commands on your computer; permissions let you decide what it can do alone and what it must always ask.

**Comparison:** house keys for a cleaner. Day one, you open each room yourself. After a while you give them the key to the kitchen and the living room, but the safe stays locked.

```mermaid
flowchart LR
    A["🤖 Claude wants to<br/>do something"] --> B{"Allowed<br/>already?"}
    B -- "yes" --> C["✅ Does it"]
    B -- "no" --> D["🙋 Asks you"]
    D -- "Yes" --> C
    D -- "Yes, don't ask again" --> E["📝 Remembers the rule"] --> C
    D -- "No" --> F["✋ Stops and<br/>waits for you"]
```

## Why it asks
Claude Code can do real things: create, move and delete files, install programs, send things to the internet. Asking first keeps you in control. Once you've said yes to the same thing twenty times, you can tell it to stop asking for that.

## Step 1 · Read a permission request
When Claude wants to run something, a box appears in the conversation.

> 📸 **What you see:** a box with the command Claude wants to run (for example `python3 make_excel.py`), a short description, and buttons: **Yes**, **Yes, and don't ask again for** (followed by the kind of command), and **No**.

- **Yes:** this time only.
- **Yes, and don't ask again for…:** this kind of command is allowed from now on, in this folder.
- **No:** Claude stops. Tell it what you'd prefer instead.

Not sure? Before clicking, type:

```
Before I accept: what does this command do, in simple words, and what
could go wrong?
```

## Step 2 · Choose a mode
The Code tab has a mode selector next to the text box. The main modes:

| Mode | What it does | Use it when |
|---|---|---|
| **Manual** (the default) | Asks before editing files or running commands | You're starting out |
| **Accept edits** | Edits files in your folder without asking; still asks for other commands | You trust what it's doing in this folder |
| **Plan** | Only reads and proposes a plan; changes nothing | Before a big task, to see the plan first |
| **Auto** | A safety check reviews each action and only stops for risky ones | You're comfortable, and it appears in your selector |
| **Bypass permissions** | Never asks | ⚠️ Not for this workshop. Leave it off |

Older versions call them "Ask permissions", "Auto accept edits" and "Plan mode". Same idea.

## Step 3 · Save permanent rules
Rules live in a small settings file inside the folder, `.claude/settings.local.json` (personal, not shared). You don't write it: ask Claude.

```
I keep approving the same commands. Look at what you've asked me in
this folder and propose a short list of safe commands to allow
always. Also deny reading .env and anything with "rm -rf". Show me the
list in simple words before saving it in .claude/settings.local.json.
```

Allowed rules look like `Bash(python3 *)`; denied ones like `Read(./.env)`. You only need to recognise them.

## The golden rules
- **Never click Yes on something you don't understand.** Ask first.
- **Deleting, sending and paying always deserve a second look.**
- If Claude asks for something strange (a password, a token in the chat), say no and ask why. Keys go in `.env` ([tutorial 03](03-api-tokens-and-env.md)).

## ✅ You've got it if…
- You can explain what the three buttons do.
- You changed the mode at least once and know which one you're in.
- Claude stopped asking you for a command you approve every day.

🏠 [Track 2](README.md) · ➡️ [02 · GitHub](02-github.md)
