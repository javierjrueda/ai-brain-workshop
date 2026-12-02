# Exercise 5 · Screen CVs for a job offer 🟡

**Goal:** turn a pile of CVs into a ranked table with reasons, in minutes. You make the decisions.

**Time:** 20 minutes. Read [sheet 07](../07-recruiting-with-ai.md) first.

## Before you start
- Create a folder **outside** any shared or public repo, for example `Documents/hiring-designer-2026/`, with a subfolder `cvs/`.
- Put the job offer in that folder as a text or PDF file, and the CVs (PDF or Word) in `cvs/`.
- **Practising?** Don't use real CVs. Ask Claude: *"Create 6 fictional CVs for this job offer, with different levels of fit, in the cvs/ folder."*
- In the Claude app, open that folder in the **Code** tab.

## Step 1 · Agree on the criteria

```
Read the job offer in this folder. Turn it into screening criteria:
- Must-haves: without them, no interview.
- Nice-to-haves: extra points.
Ignore age, gender, nationality, photos and family situation, even if
they appear in a CV. Show me the criteria and wait for my OK.
```

Change what you need: *"English is a must-have, not a nice-to-have."* Everything after this depends on these criteria.

## Step 2 · Screen

```
Now read every CV in cvs/. For each candidate, make one row in an Excel
file called screening.xlsx with:
name, must-haves met (yes/no for each), nice-to-haves met, score from
1 to 5, a one-line reason, and two questions I should ask in the
interview. Sort by score. If a CV is unreadable, tell me.
Don't invent anything that isn't written in the CV.
```

## Step 3 · Check
- Open two or three CVs yourself and compare with the table. Does the reason make sense?
- Look at the people just below the cut. Would you interview any of them? Say so: *"Move Laura up, her freelance work counts as experience."*

## Step 4 · Draft the replies (optional)

```
Draft a short, kind email for each candidate: an interview invitation
for the ones I pick, and a polite "not this time" for the rest.
Save them as drafts in a file. Don't send anything.
```

You copy, adjust and send each email yourself.

## Step 5 · Save the process, not the people

```
Save in my brain how I screen CVs: the steps, the Excel columns and the
rules (ignore personal details, never invent). No candidate names or
data.
```

When the process is over, delete the CVs you no longer need.

## ✅ You've got it if…
- You have a ranked table where every score has a reason you agree with.
- No candidate data ended up in your brain or in any repo.
- The screening recipe is saved, ready for the next job offer.

🏠 [Track 1](../README.md)
