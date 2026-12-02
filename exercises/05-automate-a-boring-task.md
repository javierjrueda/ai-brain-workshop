# Exercise 5 · Get rid of a boring task 🟢

**Goal:** have Claude do a repetitive office task you currently do by hand. No code, no websites: just ask.

**Time:** 15 minutes.

## First, find your task
Think of something you do every week or month that bores you. Real ideas from non-technical people:

| Boring task | What Claude does for you |
|---|---|
| Checking who attended a training or class | Cross-checks the invite list with the attendance report and tells you who reached the minimum (e.g. 75%) |
| Logging the team's training hours (for a grant, for the accountant) | Reads the folder of certificates and gives you a table: person, course, date and hours |
| Knowing who you haven't had a follow-up meeting with | Checks your calendar, lists who you still need to see, and suggests slots |
| Screening CVs for a job opening | Reads the CVs and ranks them against your requirements, explaining why |
| Finding candidates or clients | Prepares the search, a shortlist and a personalised message that you review and send |

## Steps
1. Describe your task to Claude with this prompt:

```
Here's a repetitive task I do by hand: [describe it the way you'd
explain it to a colleague: what you look at, where the data comes
from, what result you need and who it's for]. Help me have you do it
instead. If you need files, tell me which ones and where to put them.
At the end, give me the result as a table or a spreadsheet.
```

2. Give it the sample data it asks for (copy some into the folder; avoid real sensitive data while you practise).
3. Check the result. If something is wrong, say so naturally, as you would to a person.
4. When it works, ask: *"Save in my brain how this task is done, so next time I just say 'do the attendance report'."*

## What matters
- **You don't have to review your brain.** Claude reads it for you. You just talk: *"Remember what we discussed about X? Pick it up, I have new feedback."*
- **Next time it's one sentence.** The brain stores the "how"; you only ask for the "what".
- **You always review before sending** anything to another person.

## ✅ You've got it if…
- A task that took you half an hour is now one sentence.
- The recipe is saved in your brain (for example in `brain/my-work.md`).

> 💡 To let Claude read your calendar or email directly, use "connectors" in the Claude app (Settings → Connectors), if your company allows it.
