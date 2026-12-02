# 02 · GitHub without fear: main, pull, push

**In one sentence:** a **repo** is a folder with history, saved in the cloud. GitHub is the website where repos live. Your brain goes there, **private**, as a backup with a time machine.

**Comparison:** Google Drive with a time machine. You can go back to any earlier version, and nothing is lost if your laptop is.

## Just three words (plus one)

| Word | What it means | Comparison |
|---|---|---|
| **main** | The good, official version | The final document |
| **push** | Send your changes to the cloud | Save to the cloud |
| **pull** | Bring the latest from the cloud to your computer | Sync to get the latest |
| *commit* | A snapshot of your changes with a sentence saying what changed | A dated entry in a logbook |

```mermaid
flowchart LR
    PC["💻 Your computer<br/>(your copy)"] -- "push ⬆️<br/>send my changes" --> GH["☁️ GitHub<br/>main (private)"]
    GH -- "pull ⬇️<br/>get the latest" --> PC2["💻 Another computer"]
```

You won't need branches or merges in this workshop: one version, `main`, and two directions.

## Step 1 · Create your GitHub account
Go to <https://github.com> and sign up (free). Turn on two-factor authentication when it offers it.

> 📸 **What you see:** a dark page with a **Sign up** button at the top right. After signing up, your dashboard: a list of repos on the left (empty for now) and a green **New** button.

## Step 2 · Give your brain its own folder
Your brain lives inside the workshop folder right now. Move it out so it can have its own private history:

```
Copy the brain/ folder to Documents/my-brain on my Mac, keeping
everything including hidden files (.claude, .gitignore). Then tell me
how to open Documents/my-brain in the Code tab.
```

Open `Documents/my-brain` in the Code tab. From now on, that's your brain.

## Step 3 · Create the private repo

```
I want to save this folder in a new PRIVATE repository on my GitHub
called my-brain. Guide me step by step, assuming I know nothing about
Git. If I need to install something, tell me what and why. Before
uploading anything, check there are no passwords, tokens, CVs or other
private data, and that personal/ and .env are ignored.
```

Claude will probably install Git and GitHub's command line tool (`gh`), and open your browser once so you can log into GitHub. Accept the permission requests you understand ([tutorial 01](01-claude-code-permissions.md)).

> 📸 **What you see in the browser:** a GitHub page asking you to paste a short code (8 characters, shown in the Claude conversation) and then to **Authorize**. That's GitHub checking it's really you.

Prefer buttons? **GitHub Desktop** (<https://desktop.github.com>) does the same with a visual interface. Ask Claude to guide you with it instead.

## Step 4 · Check it's private
Open `https://github.com/<your-user>/my-brain`. Next to the name you should see the label **Private**. If it says **Public**, tell Claude: *"Make my-brain private now."*

## Step 5 · Your daily routine
You never type Git commands. You say:
- *"Save my changes and push them."* → commit + push.
- *"Get the latest from GitHub."* → pull (needed if you also use the brain on another computer).
- *"What changed in my brain this week?"* → Claude reads the history.
- *"Go back to how about-me.md was last Monday."* → the time machine.

Tip: add a line to your brain's `CLAUDE.md`: *"At the end of each session, offer to commit and push."*

## ✅ You've got it if…
- You have a repo called `my-brain` marked **Private**.
- You changed something, said "save and push" and saw it on github.com.
- You can explain main, pull and push in your own words.

⬅️ [01 · Permissions](01-claude-code-permissions.md) · ➡️ [03 · API tokens and .env](03-api-tokens-and-env.md)
