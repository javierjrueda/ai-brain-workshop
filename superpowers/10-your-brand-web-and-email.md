# 10 · Your brand's website and email, with Claude

**In one sentence:** for a new brand you need three things (a website, email on your own domain and a way to write to your audience) and Claude can help you choose, set up and run all three.

**Comparison:** opening a shop. You need the shop window (website), the letterbox with your name on it (email) and a noticeboard for regulars (newsletter). Claude is the assistant who helps you pick suppliers and keeps everything tidy.

This sheet is a short map to help you decide. Once you've chosen, ask Claude to guide you step by step.

## 1 · The website: three paths

| Path | Good when | Claude's role |
|---|---|---|
| **WordPress.com** or a builder (Squarespace, Framer, Webflow) | You want to edit visually and not maintain anything | Writes texts and page structure from your brain; you paste them in |
| **WordPress on your own server** | You want full control and many plugins | Installs and updates it on Hetzner ([04](04-hetzner-server.md)), publishes through Cloudflare ([06](06-cloudflare-domain-and-tunnel.md)) |
| **A simple site Claude builds** | A portfolio or blog, fast and cheap to host | Builds and publishes it, like the blog in [08](08-web-app-on-your-iphone.md) |

Starting prompt:

```
Read my brain. I'm launching a design brand: [one sentence]. Compare
WordPress.com, a site builder and a simple site you build, for my case:
cost per year, how I'd update it, and what I'd need to learn. Recommend
one and tell me why.
```

**Managing the site with Claude.** With WordPress, Claude can draft posts and pages from your brain. To let it publish directly, WordPress has *application passwords* (a kind of [API token](03-api-tokens-and-env.md)): keep it in `.env`, and ask Claude to always save as draft so you publish. WordPress also has an official [MCP adapter](https://github.com/WordPress/mcp-adapter) that lets AI apps use a site's actions as tools; ask Claude whether your setup needs it.

## 2 · Email on your domain
`hello@yourbrand.com` looks more serious than a free address. Options: Google Workspace, Microsoft 365, or smaller providers. They charge per mailbox per month.

Setting it up means adding a few lines to your domain's DNS (called MX, SPF, DKIM and DMARC: they say where your email lives and prove it's really you). If your domain is in Cloudflare, Claude can add them:

```
I'm setting up email for mydomain.com with [provider]. Tell me which
DNS records the provider asks for, then add them in Cloudflare using
the token in .env. Show me each record before adding it, and don't
touch any existing record.
```

## 3 · Writing to your audience
A newsletter tool (Substack, Buttondown, Mailchimp, Ghost and others) handles subscribers, unsubscribes and sending. Choose one that lets you export your list. Claude writes the drafts from your brain, like your [personal newsletter](../base/exercises/08-weekly-sources-digest.md), and you send.

## Rules that don't change
- Claude drafts; you publish and send. Public content and emails go out under your name.
- Subscriber lists are personal data: keep them in the newsletter tool, never in a repo.
- Every account you create (hosting, email, newsletter) is yours: use your own email to sign up and keep the passwords in a password manager, not in the brain.

## ✅ You've got it if…
- You chose a path for the website and know its yearly cost.
- You know which DNS records your email needs and who adds them.
- Claude drafted your first page or post from your brain.

⬅️ [09 · Challenge](09-challenge-make-it-an-app.md) · 🏠 [Track 2](README.md)
