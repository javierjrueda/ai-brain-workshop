# 05 · Tailscale: a private network for your devices

**In one sentence:** Tailscale connects your laptop, your phone and your server in a private network, so your apps are reachable only from your devices.

**Comparison:** a private corridor between your rooms. Visitors on the street can't even see the doors.

```mermaid
flowchart LR
    M["📱 Your iPhone"] -- "🔑 Tailscale" --> S["🖥️ Your server<br/>private apps"]
    L["💻 Your Mac"] -- "🔑 Tailscale" --> S
    W["🌍 The internet"] -. "❌ nothing to see" .-> S
```

## When you need it
For anything **just for you or your team**: your dashboard, a tool that reads your brain, an agent's admin page. If it's for the public (a blog, a page for clients), use [Cloudflare](06-cloudflare-domain-and-tunnel.md) for that part.

The free Personal plan is enough: up to 6 users and unlimited devices.

## Step 1 · Your account and your Mac
1. Go to <https://tailscale.com> and sign up with your Google, Microsoft or Apple account.
2. Download the Mac app from the same site and log in.

> 📸 **What you see:** a small Tailscale icon in the menu bar at the top of your screen. Click it: it shows **Connected** and your Mac's name.

## Step 2 · Your iPhone
Install **Tailscale** from the App Store, log in with the same account, and allow the VPN configuration when iOS asks.

> 📸 **What you see:** a big switch at the top. On means your phone is in your private network. A **VPN** label appears in the status bar.

## Step 3 · Your server
Open your server folder (`Documents/my-server`, from [tutorial 04](04-hetzner-server.md)) in the Code tab:

```
Install Tailscale on my Hetzner server and connect it to my Tailscale
account with Tailscale SSH on. When you get a login link, give it to me
and wait until I've opened it. Then:
1. check I can connect to the server through Tailscale,
2. close SSH on the public internet in the firewall, so the server is
   only reachable through Tailscale,
3. update README.md with the server's Tailscale name.
Explain each step before doing it.
```

Open the link Claude gives you, log in, and the server appears in your network.

> 📸 **What you see in the browser:** a Tailscale page saying a new device wants to join, with a **Connect** button.

## Step 4 · Reach an app from your phone
When you have an app running on the server (for example on port 3000):

```
Publish the app on port 3000 privately with tailscale serve, in the
background, with HTTPS. Give me the address to open on my iPhone.
```

The address looks like `https://my-server.your-network.ts.net`. It only opens on devices with Tailscale switched on. Try it on your phone with Tailscale on, then off: with it off, the page won't load.

## ✅ You've got it if…
- Your Mac, iPhone and server appear in the Tailscale app.
- The server no longer accepts SSH from the public internet.
- You opened something on the server from your phone, privately.

⬅️ [04 · Hetzner](04-hetzner-server.md) · ➡️ [06 · Cloudflare](06-cloudflare-domain-and-tunnel.md)
