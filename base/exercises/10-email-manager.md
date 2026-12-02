# Exercise 10 · Your email manager 🟡

**Goal:** an agent that goes through your inbox, sorts each email, drafts the replies and keeps your projects' next steps up to date. You review and send.

**Time:** 25 minutes.

```mermaid
flowchart LR
    I["✉️ New emails"] --> C["🏷️ Sort<br/>project · admin · reply · read later · ignore"]
    C --> D["📝 Draft replies"]
    C --> P["📁 Update the project's<br/>next step in the brain"]
    D --> Y["👀 You review and send"]
```

## Before you start
- Connect your email to Claude (see [sheet 03](../03-claude-app-and-claude-code.md#connectors-your-calendar-and-email)). If your company doesn't allow it, export 5 to 10 emails as PDF into a folder and use those.
- Have at least one project in your brain (see [exercise 7](07-your-project-as-a-company.md)).

## Step 1 · Teach it your rules

```
I want you to help me manage my email. Interview me, one question at a
time, to write my email rules in brain/my-work.md:
- the categories I use (for example: project, admin, needs a reply,
  read later, ignore),
- who is important (clients, my boss, my team) and how to recognise
  them, without saving email addresses,
- my tone in replies, with an example,
- what I never want you to do (for example: accept meetings, mention
  prices).
```

## Step 2 · First pass

```
Read my email rules in brain/my-work.md. Go through my emails from the
last 2 days. For each one:
1. Put it in a category.
2. If it needs a reply, draft one in my tone.
3. If it's about one of my projects, tell me the next step it implies.
Show me a table: from, subject, category, next step. Then the drafts.
Don't send, archive or delete anything.
```

## Step 3 · Review
- Wrong category? *"Newsletters from that sender are 'read later', not 'ignore'."* Ask Claude to add it to your rules.
- Read every draft. Edit, copy into your email and send it yourself. (If your email connector can create drafts, you can ask for them as drafts in your inbox. Still never sent.)
- Agree with the next steps? *"Update the projects with those next steps and today's date."*

## Step 4 · Make it a habit

```
Save this as my morning email routine. When I say "email round",
do steps 1 to 3 for emails since the last round.
```

## ✅ You've got it if…
- Your email rules are in the brain.
- "Email round" gives you a sorted table and drafts in a few minutes.
- No email left your account without you reading it first.

🏠 [Track 1](../README.md)
