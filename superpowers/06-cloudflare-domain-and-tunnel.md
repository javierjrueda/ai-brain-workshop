# 06 · Cloudflare: your own domain, DNS and a tunnel

**In one sentence:** Cloudflare puts something from your server on your own address (`blog.yourname.com`) for the whole world to see, without opening doors on the server.

**Comparison:** a shop sign and a doorman. The **domain** is the address on the sign. **DNS** is the phone book that says which building that address is. The **tunnel** is a private delivery corridor: the doorman takes visitors to your shop, and your back door stays locked.

```mermaid
flowchart LR
    W["🌍 Anyone<br/>blog.yourname.com"] --> CF["🚪 Cloudflare<br/>DNS + doorman"]
    CF == "🔒 tunnel<br/>(started from inside)" ==> S["🖥️ Your server<br/>cloudflared + your app"]
```

## When you need it
When something must be **public**: a newsletter or blog, a landing page, a tool for clients. For private things, [Tailscale](05-tailscale.md) is simpler and safer.

## Step 1 · Account and domain
1. Sign up at <https://dash.cloudflare.com> and verify your email.
2. Get a domain, one of two ways:
   - **Buy a new one at Cloudflare:** in the dashboard, **Domain Registration → Register Domains**. Cloudflare sells at cost, no markup.
   - **Use one you already have** (bought elsewhere): **Add a domain**, then follow the instructions to change its **nameservers** at your current provider to the two Cloudflare gives you. It can take a few hours.

> 📸 **What you see:** your domain listed on the account home page with the status **Active** once it's ready.

Not sure how to change nameservers at your provider? Ask Claude: *"My domain is at [provider]. Guide me to change its nameservers to these two: [paste them]."*

## Step 2 · Token in `.env`
Follow [tutorial 03, step 3](03-api-tokens-and-env.md#step-3--get-a-cloudflare-api-token). Paste `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the `.env` of your server folder (`Documents/my-server`).

## Step 3 · Claude builds the tunnel
You need an app running on the server first, for example a blog on port 3000 ([tutorial 08](08-web-app-on-your-iphone.md) shows how to build one).

```
Using CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID from .env, publish
the app running on port 3000 of my Hetzner server at
blog.mydomain.com through a Cloudflare Tunnel:
1. create a tunnel called my-server,
2. install cloudflared on the server as a service that starts on boot,
3. route blog.mydomain.com to http://localhost:3000,
4. create the DNS record.
Keep the tunnel's own token on the server only, never in this folder's
files or in the chat. Don't open any port in the server's firewall.
Explain each step before doing it and update README.md at the end.
```

Then open `https://blog.mydomain.com` on your phone, without Tailscale. It works, with HTTPS (the padlock), and your server still has no open doors.

> 📸 **What you see in the dashboard (to check):** **Networking → Tunnels** lists `my-server` as **Healthy**. Inside it, **Routes** shows `blog.mydomain.com → http://localhost:3000`.

## DNS in two sentences
Each line in your domain's DNS says "this name goes there". You'll rarely touch it by hand: when Claude creates the tunnel, it adds the line. If you also use email with your domain, tell Claude before changing anything: *"Don't touch the MX records, my email depends on them."*

## Optional · A login in front
Want a public address that only certain people can open (your team, a client)? Ask: *"Protect blog.mydomain.com with Cloudflare Access so only these emails can log in: [list]."*

## ✅ You've got it if…
- Your domain is **Active** in Cloudflare.
- Your app opens at your own address from any device.
- The tunnel shows **Healthy** and the server's firewall still has no web ports open.

⬅️ [05 · Tailscale](05-tailscale.md) · ➡️ [07 · Claude Artifacts](07-claude-artifacts.md)
