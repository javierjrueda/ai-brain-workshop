# Exercise 4 · Get rid of a boring task 🟢

**Goal:** have Claude do a repetitive office task you currently do by hand. No code, no websites: just ask.

**Time:** 15 minutes. Read [sheet 06](../06-automate-a-boring-task.md) first.

## First, find your task
Think of something you do every week or month that bores you. Real ideas from non-technical people:

| Boring task | What Claude does for you | Worked example |
|---|---|---|
| Checking who attended a training course | Cross-checks the calendar with the attendance emails and tells you who reached 75% | [training-attendance](../examples/training-attendance.md) |
| Logging the team's training hours for a subsidy | Reads the certificates and gives you a table: person, course, date, hours | [training-hours-report](../examples/training-hours-report.md) |
| Knowing who is due a follow-up meeting | Checks your calendar, lists who you haven't seen, suggests slots | [follow-up-meetings](../examples/follow-up-meetings.md) |
| Answering new feedback on an old topic | Finds the old meeting, compares, drafts the reply | [resume-a-conversation](../examples/resume-a-conversation.md) |
| Screening CVs, finding candidates | See [exercise 5](05-screen-cvs.md) and [exercise 6](06-linkedin-candidates.md) | |

If one of the worked examples is your case, use its prompt and change the details.

## Steps
1. Describe your own task with this prompt:

```
Here's a repetitive task I do by hand: [describe it the way you'd
explain it to a colleague: what you look at, where the data comes
from, what rule you apply, what result you need and who it's for].
Help me have you do it instead. If you need files, tell me which ones
and where to put them. Ask me questions before you start if anything
is unclear. At the end, give me the result as an Excel file.
```

2. Give it the sample data it asks for. While you practise, use a small sample and avoid real sensitive data.
3. Check the result. If something is wrong, say so naturally, as you would to a person.
4. When it works, save the recipe:

```
Save in my brain how this task is done (sources, rule, format, who it's
for, and the corrections I made), without any personal data. From now
on, when I say "[short name of the task]", follow that recipe.
```

## What matters
- **You don't have to open your brain.** Claude reads it for you. You just talk.
- **Next time it's one sentence.** The brain stores the "how"; you only ask for the "what".
- **You always review before sending** anything to another person.

## ✅ You've got it if…
- A task that took you half an hour is now one sentence.
- The recipe is saved in your brain (for example in `brain/my-work.md`).
- In a new conversation, saying the task's short name is enough.

🏠 [Track 1](../README.md)
