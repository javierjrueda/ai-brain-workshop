# 04 · Hetzner: rent a server, Claude sets it up

**In one sentence:** a server is a computer in a data centre that is always on; Hetzner rents you one for a few euros a month, and Claude does the setting up.

**Comparison:** renting a small shop instead of working from your kitchen table. Your apps and agents live there and keep working when your laptop is closed.

```mermaid
flowchart LR
    Y["🙋 You<br/>account + token"] --> C["🤖 Claude Code<br/>on your Mac"]
    C -- "Hetzner API<br/>(token in .env)" --> S["🖥️ Your server<br/>in Germany or Finland"]
    C -- "SSH key<br/>(a digital key)" --> S
```

## When you need it
Only when something must run **24/7**: an agent that sends you a digest every Monday, a small app for your team, a blog. For everything in Track 1, your laptop is enough.

## Step 1 · Account and project
1. Sign up at <https://www.hetzner.com/cloud>. Hetzner may ask you to verify your identity (an ID document or a card prepayment). It's normal.
2. Open <https://console.hetzner.com> and create a project called `my-server`.

> 📸 **What you see:** a list of projects as cards. **+ New project** creates one. Inside a project, the left menu shows **Servers**, **Firewalls**, **Security** and more.

## Step 2 · A folder for your server work
Keep server work out of your brain. Ask Claude:

```
Create a folder Documents/my-server with a .gitignore that ignores .env,
and a CLAUDE.md that says: "This folder manages my Hetzner server.
Never print or commit tokens. Explain each step simply before doing it."
```

Open that folder in the Code tab.

## Step 3 · Token in `.env`
Follow [tutorial 03, step 2](03-api-tokens-and-env.md#step-2--get-a-hetzner-api-token) and paste the token in `Documents/my-server/.env`.

## Step 4 · Claude creates the server

```
Using the Hetzner token in .env, create the cheapest shared-vCPU Ubuntu
server in my project, in an EU location. Before creating it, tell me
the plan name and the monthly price and wait for my OK.
Steps I expect:
1. Install the hcloud command line tool if needed.
2. Create an SSH key on my Mac for this server and upload it.
3. Create the server with that key (no root password).
Explain each step in one sentence before doing it.
```

Expect roughly 5 to 7 euros a month for the smallest plan (prices change with location). Approve the price, and a minute later you have a server.

## Step 5 · Claude secures it

```
Now set up the server safely for a beginner:
- install all updates and turn on automatic security updates,
- create a normal user for me with sudo, using the same SSH key,
- turn off password login and root login,
- turn on a firewall that only allows SSH for now.
Then write a short README.md here with what you did, the server's name
and IP, and how to connect. No secrets in the README.
```

> 📸 **What you see:** Claude asks permission for commands starting with `ssh`. Each one runs on the server, not on your Mac. Read the description and accept.

Next step, strongly recommended: [tutorial 05 · Tailscale](05-tailscale.md), so the server is only reachable from your devices.

## Costs: the one thing to remember
- Hetzner bills **by the hour**, with a monthly cap.
- A server that is **switched off still costs money**. Only **deleting** it stops the bill.
- Done experimenting? *"Delete the Hetzner server my-server. Confirm with me first."*

## ✅ You've got it if…
- You have a server and know its monthly price.
- `README.md` in `Documents/my-server` explains it, with no secrets.
- You know how to delete it.

⬅️ [03 · API tokens](03-api-tokens-and-env.md) · ➡️ [05 · Tailscale](05-tailscale.md)
