# Track 2 · Superpowers ⚡

**Optional. For class 2 and beyond.** Each tutorial adds one power: fewer permission prompts, your brain backed up in the cloud, or your own apps running 24/7, on your own address or only for your devices.

You don't need any of this to get value from your brain. Do [Track 1](../base/README.md) first. Come here when you want one of these:

| I want to… | Tutorial |
|---|---|
| Stop clicking "Yes" all the time, safely | [01 · Claude Code and permissions](01-claude-code-permissions.md) |
| Back up my brain in the cloud, with history | [02 · GitHub: main, pull, push](02-github.md) |
| Let Claude use other services for me | [03 · API tokens and `.env`](03-api-tokens-and-env.md) |
| Have something running 24/7 | [04 · Hetzner: rent a server](04-hetzner-server.md) |
| Reach it only from my devices | [05 · Tailscale: a private network](05-tailscale.md) |
| Show it to the world on my own domain | [06 · Cloudflare: domain, DNS and tunnel](06-cloudflare-domain-and-tunnel.md) |
| Try an app idea in seconds | [07 · Claude Artifacts](07-claude-artifacts.md) |
| Have my own app on my iPhone (a tool, a blog) | [08 · A web app on your iPhone](08-web-app-on-your-iphone.md) |
| Put it all together | [09 · Challenge: turn it into an app](09-challenge-make-it-an-app.md) |
| Launch my brand: website, email on my domain, newsletter | [10 · Your brand's website and email](10-your-brand-web-and-email.md) |

## How the pieces fit

```mermaid
flowchart LR
    B["🧠 Your brain"] -- "02 GitHub" --> G["☁️ Private backup"]
    C["🤖 Claude Code<br/>01 permissions"] -- "03 tokens in .env" --> H["🖥️ 04 Hetzner server"]
    H -- "05 Tailscale" --> ME["📱💻 Only your devices"]
    H -- "06 Cloudflare" --> W["🌍 yourdomain.com"]
    A["⚡ 07 Artifact<br/>prototype"] -. "08 becomes" .-> APP["📱 Your web app"]
    APP --> H
```

## The order
- **01 to 03** are useful on their own, even if you never rent a server.
- **04, 05, 06** go in order: rent the server, lock it (Tailscale), then open only what must be public (Cloudflare).
- **07 and 08** are the "make it an app" path: prototype as an Artifact, then build your own.

## How every tutorial works
- 📸 **What you see** boxes describe the screen in words, so you know you're in the right place.
- Grey boxes are prompts: copy them into Claude Code and change the details.
- Claude does the technical part. You create the accounts, paste keys into `.env` and approve what it asks.
- Stuck? Tell Claude exactly what you see: *"I'm on the Cloudflare page and I don't see the Create Token button. Here's what I see: …"*

## Costs, roughly
GitHub, Tailscale (personal) and Cloudflare (tunnel and DNS) are free for this use. A Hetzner server costs from about 5 EUR a month. A domain is around 10 euros a year, depending on the ending (`.com`, `.es`…).

## Ideas for class 2
- Sending your newsletter by email to subscribers (sign-up form, list, sending).

🏠 [Back to start](../README.md)
