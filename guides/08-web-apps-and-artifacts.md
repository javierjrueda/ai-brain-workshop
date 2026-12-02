# 08 · Web apps and Artifacts *(optional)*

## Claude Artifacts
**In one sentence:** pages and mini apps that Claude creates and publishes instantly, from the chat.

**Comparison:** a prototype that appears in seconds.

- ✅ Great for trying ideas, dashboards, calculators, presentations.
- ⚠️ **They can only be shared inside your Claude organisation.** To show it to a client or the world, you need your own web app.

## Web app on your iPhone
**In one sentence:** a website saved to your home screen that opens and works like an app.

**Comparison:** a shortcut that looks like an app.

How: open the site in Safari → Share button → **Add to Home Screen**.

```mermaid
flowchart LR
    A["💡 Idea"] --> B["🛠️ Claude Code<br/>builds the app"]
    B --> C["🖥️ Hetzner<br/>keeps it running"]
    C --> D["🔑 Tailscale or 🚪 Cloudflare<br/>you (or your clients) get in"]
    D --> E["📱 Icon on your iPhone"]
```

## From Artifact to your own app
1. Try the idea as an Artifact (fast, nothing to set up).
2. If you use it every day, ask Claude Code to turn it into a web app.
3. Put it on your server ([sheet 07](07-servers-and-domains.md)) and add it to your iPhone.

⬅️ [07 · Servers](07-servers-and-domains.md) · ➡️ [09 · How a brain is organised](09-how-a-brain-is-organised.md)
