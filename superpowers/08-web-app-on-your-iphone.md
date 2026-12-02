# 08 · A web app on your iPhone

**In one sentence:** a website that you add to your iPhone's home screen and that opens full screen, with its own icon, like an app. No App Store needed.

**Comparison:** a shortcut dressed as an app. It looks and feels like one, but it's your own web page underneath.

```mermaid
flowchart LR
    A["💡 Idea"] --> B["🛠️ Claude Code<br/>builds the app"]
    B --> C["🖥️ Hetzner<br/>keeps it running"]
    C --> D{"Who is it for?"}
    D -- "only me / my team" --> T["🔑 Tailscale"]
    D -- "everyone" --> CF["🚪 Cloudflare + domain"]
    T --> P["📱 Icon on your iPhone"]
    CF --> P
```

## Two examples
- **A small tool, just for you:** your attendance report as a page, a form to drop voice notes into your brain, a dashboard of your projects. → private, with [Tailscale](05-tailscale.md).
- **A newsletter or blog:** posts written from your voice notes, readable by anyone, installable on readers' phones. → public, with [Cloudflare](06-cloudflare-domain-and-tunnel.md).

The steps are the same. This tutorial follows the blog.

## Step 1 · Build it on your Mac
Create a folder, for example `Documents/my-blog`, and open it in the Code tab:

```
Build a simple blog in this folder that works as a web app on the
iPhone:
- posts are Markdown files in posts/, newest first,
- clean, readable design that looks good on a phone,
- a web app manifest and an app icon (a simple letter on a coloured
  background), so it opens full screen from the home screen,
- as few dependencies as possible.
Start it on my Mac and give me the address to preview it.
Then write a README.md explaining how to add a post.
```

> 📸 **What you see:** Claude creates files, asks permission to run a command, and gives you an address like `http://localhost:3000`. Open it in your browser: your blog, with an example post.

Change anything by talking: *"Bigger titles, serif font, add an About page from my about-me.md."*

## Step 2 · Write the first post with your brain

```
Here's a voice note transcript: [paste]. Write a short blog post from
it in my tone (read my brain's about-me.md), save it in posts/ and show
it to me before publishing anything.
```

## Step 3 · Put it on your server
You need [tutorial 04](04-hetzner-server.md) done (and [06](06-cloudflare-domain-and-tunnel.md) for a public blog).

```
Deploy this blog to my Hetzner server so it runs on port 3000 and
restarts by itself if the server reboots. Then publish it at
blog.mydomain.com through my Cloudflare tunnel.
Add to README.md the one sentence I need to say to you to publish a
new post.
```

For a private tool, replace the last part with: *"Publish it privately with tailscale serve."*

## Step 4 · Add it to your iPhone
1. Open the address in **Safari** on your iPhone.
2. Tap the **Share** button (the square with an arrow). If you don't see it, tap **More** (···) first.
3. Scroll and tap **Add to Home Screen**. If it isn't in the list, scroll to the bottom, tap **Edit Actions** and add it.
4. Make sure **Open as Web App** is on, then tap **Add**.

> 📸 **What you see:** a new icon on your home screen. Tap it: the blog opens full screen, with no Safari address bar.

## Step 5 · Publishing becomes one sentence
*"Write a post from this voice note, show it to me and, when I say OK, publish it."* Nothing goes live until you've read it.

## ✅ You've got it if…
- Your app has an icon on your iPhone and opens full screen.
- You published something new with a single sentence.
- You know whether it's private (Tailscale) or public (Cloudflare), and why.

⬅️ [07 · Claude Artifacts](07-claude-artifacts.md) · ➡️ [09 · Challenge: make it an app](09-challenge-make-it-an-app.md)
