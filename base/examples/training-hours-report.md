# Worked example · All training hours of the year

**The situation:** the company gets a training subsidy. Once a year the accountant needs every training course the team did: who, which course, when, how many hours. The information is spread over certificates (PDF), calendar events and emails.

**Data:** a folder of certificates + calendar.
**Rule:** every course between January 1 and December 31, with its hours.
**Result:** one Excel for the accountant, plus a list of what's missing.

## Before you start
- Put all the certificates you have in one folder, for example `training-2026/`, inside the folder Claude is working in.
- Don't rename them. Claude reads the content, not the file name.

## The prompt

```
I need the training report of 2026 for the accountant (it's for a
training subsidy). Sources:
- the certificates in the folder training-2026/
- events in my calendar with "training" or "course" in the title

Make an Excel with one row per person and course: name, course,
provider, start date, end date, hours, and source (certificate or
calendar). Add a total of hours per person and a grand total.

Then give me a separate list of problems: courses in the calendar with
no certificate, certificates with no hours written, and duplicates.
Don't guess any number: if the hours are missing, leave the cell empty.
```

## What usually happens
- Some certificates are scans. Claude can read most of them; it tells you which ones it couldn't.
- The "problems" list is the most valuable part: it's exactly what you'd otherwise discover the day before the deadline.
- If the accountant wants a specific format, give Claude an example file: *"Use the same columns as last-year-report.xlsx."*

## Save the recipe

```
Save in brain/my-work.md the recipe for the annual training report:
sources, columns, the rule "never guess hours" and who receives it.
```

> 🔒 Certificates have personal data. Keep the folder on your computer, not in a shared or public repo.

🏠 [Back to sheet 06](../06-automate-a-boring-task.md)
