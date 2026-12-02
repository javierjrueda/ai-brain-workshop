# 03 · API tokens and `.env`

**API token, in one sentence:** a long password that lets **one program talk to another** on your behalf (for example, Claude with your Hetzner or Cloudflare account).

**Comparison:** the key to a mailbox. Whoever has it gets in. That's why you don't leave it lying around.

**`.env`, in one sentence:** a small text file where you keep those keys, separate from everything you share.

**Comparison:** the safe, not the sticky note on your screen.

```mermaid
flowchart LR
    subgraph REPO["📁 Your folder"]
      direction TB
      A["brain files ✅ uploaded"]
      E["🔐 .env ❌ NEVER uploaded"]
    end
    G[".gitignore<br/>'ignore .env'"] -.-> E
    REPO -- push --> GH["☁️ GitHub"]
```

## What a `.env` looks like

```
HETZNER_API_TOKEN=paste-it-here
CLOUDFLARE_API_TOKEN=paste-it-here
CLOUDFLARE_ACCOUNT_ID=paste-it-here
```

One line per key: `NAME=value`. No spaces, no quotes. This workshop has a template: [`.env.example`](../.env.example).

## The 5 rules
1. **Keys go in `.env`.** Never in the brain, never in a screenshot, never in a chat you share.
2. **You paste them, not Claude.** Open `.env` yourself and paste the key there. Don't paste it into the conversation.
3. **`.env` is in `.gitignore`**, so GitHub never receives it. Check it once: *"Is .env ignored by Git here?"*
4. **One key per use**, with only the permissions it needs. If one leaks, you replace only that one.
5. **If a key leaks, revoke it** on the service's website and create a new one. Leaked means: pasted in a public place, a shared screen, a screenshot.

## Step 1 · Create the `.env` file

```
Create a .env file in this folder from .env.example, check that .env is
in .gitignore, and open .env in TextEdit so I can paste my keys.
Don't ask me for the keys in the chat.
```

> 📸 **What you see:** a TextEdit window with the lines from the template. Files starting with a dot are hidden in Finder; press **Cmd + Shift + .** to show them.

## Step 2 · Get a Hetzner API token
You need a Hetzner account and a project first ([tutorial 04](04-hetzner-server.md), step 1).
1. Go to <https://console.hetzner.com> and open your project.
2. In the left menu: **Security → API tokens → Generate API token**.
3. Description: `claude`. Permission: **Read & Write** (Claude needs to create the server).
4. Click **Generate** and copy the token. **It's shown only once.**
5. Paste it in `.env` after `HETZNER_API_TOKEN=` and save.

The token only works for that project.

## Step 3 · Get a Cloudflare API token
You need a Cloudflare account, and a domain in it if you want one ([tutorial 06](06-cloudflare-domain-and-tunnel.md)).
1. Go to <https://dash.cloudflare.com>. Top right, your profile icon → **My Profile → API Tokens → Create Token**.
2. Choose **Create Custom Token** and give it a name: `claude-tunnel`.
3. Permissions (click **+ Add more** for each line):
   - **Account → Cloudflare Tunnel → Edit**
   - **Zone → DNS → Edit**
4. Zone resources: **Include → Specific zone →** your domain.
5. **Continue to summary → Create Token.** Copy it. **It's shown only once.**
6. Paste it in `.env` after `CLOUDFLARE_API_TOKEN=`.
7. Account ID: on your account home page, press **Cmd + K**, type `Copy account ID`, and paste it after `CLOUDFLARE_ACCOUNT_ID=`.

> 📸 **What you see:** a summary page listing the permissions, then the token in a grey box with a **Copy** button and a warning that you won't see it again.

## Step 4 · Let Claude use the keys without seeing them

```
Check that .env has HETZNER_API_TOKEN, CLOUDFLARE_API_TOKEN and
CLOUDFLARE_ACCOUNT_ID filled in, without printing their values.
```

## ✅ You've got it if…
- Your keys are in `.env` and nowhere else.
- `.env` is ignored by Git.
- You know where to revoke each key if it leaks.

⬅️ [02 · GitHub](02-github.md) · ➡️ [04 · Hetzner](04-hetzner-server.md)
