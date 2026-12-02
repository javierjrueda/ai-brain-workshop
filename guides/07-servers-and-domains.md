# 07 · Hetzner, Cloudflare and Tailscale *(optional)*

This is for when you want your agents and apps to **run 24/7, even when your computer is off**. Today you only need the idea.

| Piece | In one sentence | Comparison |
|---|---|---|
| **Hetzner** | A rented computer on the internet, always on (a few euros a month) | A rented shop where your app lives |
| **Cloudflare** | Puts your app on your own domain (`myapp.yourdomain.com`) and protects it | The doorman and the sign on the door |
| **Tailscale** | A private network: only your devices can get in | A key that only your phone and laptop have |

```mermaid
flowchart LR
    M["📱 Your phone"] -- "🔑 Tailscale<br/>(only your devices)" --> S
    L["💻 Your laptop"] -- "🔑 Tailscale" --> S
    W["🌍 Anyone"] -- "🚪 Cloudflare<br/>yourdomain.com" --> S
    S["🖥️ Hetzner server<br/>your agents and apps<br/>running 24/7"]
```

## Which one do I use?
- **Something just for you** (your CRM, your dashboard, your brain online) → Tailscale. Nobody else can even see it exists.
- **Something to show others** (a website, a tool for clients) → Cloudflare with your domain.

## How to set it up
You don't need to know about servers. Claude Code can guide you step by step: *"I want to put this app on a Hetzner server so only I can access it with Tailscale. Guide me."* You'll need an account on each service, and you'll keep their keys in `.env` (see [sheet 05](05-api-tokens-and-env.md)).

⬅️ [06 · Meetings](06-meeting-transcripts.md) · ➡️ [08 · Web apps and Artifacts](08-web-apps-and-artifacts.md)
