# Worked example · Who reached 75% attendance

**The situation:** a manager runs an in-house training course (12 sessions, booked in Google Calendar). After each session, the trainer emails the attendance list. To get the training certificate, each person needs **at least 75% attendance**. Doing it by hand: one afternoon with a calculator.

**Data:** the calendar events of the course + the attendance emails.
**Rule:** attended sessions ÷ total sessions ≥ 75%.
**Result:** an Excel the manager sends to HR.

## Before you start
- Connect your calendar and email (see [sheet 03](../03-claude-app-and-claude-code.md#connectors-your-calendar-and-email)). If you can't, export the attendance emails as PDF into a folder and tell Claude where they are.

## The prompt

```
I run the "Customer service basics" course. The sessions are the events
called "Customer service basics" in my Google Calendar between
2026-09-01 and 2026-11-30. After each session the trainer emails me
the attendance list with the subject "Attendance - Customer service".

1. List the sessions you find, with their dates, and wait for me to
   confirm the list is complete.
2. For each person, count how many sessions they attended.
3. Make an Excel with: name, sessions attended, total sessions,
   percentage, and "Yes/No" for 75% or more. Sort by percentage.
4. Tell me which emails you couldn't read or any name that appears
   written in two different ways.
```

## What usually happens
- Claude finds 11 sessions, not 12: one was renamed. You say *"The one on 10-14 called 'CS basics' also counts."*
- A name appears as "Ana G." and "Ana García". Claude asks if they are the same person. Answer, and it merges them.
- A justified absence: *"Pablo's absence on 10-21 was a medical leave, count it as attended."*

## Save the recipe

```
Save in brain/my-work.md how the attendance report is done: where the
data comes from, the 75% rule, the Excel columns and the corrections
I usually make. No names of attendees. From now on, when I say
"attendance report for <course>", follow that recipe.
```

Next month the whole task is: *"Attendance report for Customer service basics, October to December."*

🏠 [Back to sheet 06](../06-automate-a-boring-task.md)
