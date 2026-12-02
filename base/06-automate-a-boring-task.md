# 06 · Automate a boring task

**In one sentence:** any task where you look at data, apply a rule and produce a table or a message can be handed to Claude with one sentence, once it has learned the recipe.

**Comparison:** a recipe card. The first time you cook with a friend and explain every step. After that, the friend cooks it alone when you say "make the usual".

```mermaid
flowchart LR
    A["📥 Ingredients<br/>calendar, emails,<br/>a folder of PDFs, a list"] --> B["📏 Your rule<br/>'75% attendance'<br/>'hours per person'"]
    B --> C["📊 The dish<br/>Excel, report,<br/>draft email"]
    C --> D["👀 You review"]
    D -- "save the recipe" --> E["🧠 brain/my-work.md<br/>or a skill"]
```

## The four questions
Explain the task the way you would to a new colleague. Answer these and Claude has all it needs:
1. **Where does the data come from?** Your calendar, your inbox, a folder of certificates, a spreadsheet.
2. **What's the rule?** "At least 75% of the sessions", "all hours from January to December", "everyone I haven't seen in 30 days".
3. **What do you want at the end?** An Excel, a table in the chat, a draft email.
4. **Who is it for?** You, your boss, the accountant. This changes the format.

## Worked examples (real cases, names changed)
A manager with no technical background uses these every month:

| Task | Worked example |
|---|---|
| Who reached 75% attendance in a training course | [training-attendance](examples/training-attendance.md) |
| All training hours of the year, for a subsidy report | [training-hours-report](examples/training-hours-report.md) |
| Which team members are due a follow-up meeting, and free slots | [follow-up-meetings](examples/follow-up-meetings.md) |
| Picking up an old conversation with new feedback | [resume-a-conversation](examples/resume-a-conversation.md) |

## Habits that help
- **Start with a small sample.** One month, five people. Check it. Then run it for real.
- **Correct it like a person.** *"No, Laura's absence on the 12th was justified, count it as attended."* Claude fixes it and remembers if you ask.
- **Save the recipe.** *"Save in my brain how this task is done, so next time I just say 'do the attendance report'."* Claude writes it in `brain/my-work.md`, or turns it into a [skill](04-how-a-brain-is-organised.md#5-skills-recipes-the-ai-can-repeat).

## Claude prepares, you send
Emails, invitations and messages to other people are always drafts you read first.

➡️ Practise it in [exercise 4](exercises/04-automate-a-boring-task.md).

⬅️ [05 · Meetings and voice notes](05-meetings-and-voice-notes.md) · ➡️ [07 · Recruiting with AI](07-recruiting-with-ai.md)
