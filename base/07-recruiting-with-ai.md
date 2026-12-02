# 07 · Recruiting with AI: CVs and LinkedIn

**In one sentence:** Claude reads CVs and profiles against your requirements, ranks them with reasons and drafts the first message. **You decide and you send.**

**Comparison:** a very fast assistant who pre-sorts the pile of CVs on your desk and sticks a note on each one. The hiring decision is still yours.

```mermaid
flowchart LR
    J["📋 Job offer<br/>must-haves and nice-to-haves"] --> C["🤖 Claude reads<br/>CVs or profiles"]
    C --> T["📊 Ranked table<br/>with reasons"]
    T --> Y["👀 You decide"]
    Y --> M["✉️ Draft message"]
    M --> S["🙋 You send it"]
```

## Two jobs, one method
| Job | What you give Claude | What you get |
|---|---|---|
| **Screen CVs** | The job offer and a folder of CV files (PDF or Word) | A table: name, score, matches, gaps, questions for the interview |
| **Find candidates on LinkedIn** | The job offer | A search you paste into LinkedIn, a way to score profiles, and a first message per person |

## The method
1. **Write the criteria first.** Ask Claude to turn the job offer into a short list: *must-haves* (no match, no interview) and *nice-to-haves* (extra points). Check it carefully: these criteria decide who gets an interview.
2. **Score only against the criteria.** Every score comes with a reason you can read: "4/5: 6 years in retail, no Excel mentioned".
3. **You review every case before acting.** The table is a starting point, not a verdict.
4. **Messages are drafts.** Claude writes; you edit, copy and send from your own account.

## Rules for people's data
- **CVs are personal data.** Keep them on your computer, in a folder that is **not** uploaded anywhere. Never put them in a public repo. In your brain, they belong in `brain/personal/` or outside the brain.
- **Same criteria for everyone.** Remove from the criteria anything about age, gender, nationality, photos or family. Ask Claude to ignore those details in the CVs.
- **Delete when you're done.** When the process ends, delete the CVs and the table if you don't need them. Your company may have its own retention rules: follow them.
- **LinkedIn, by hand.** Don't ask Claude to log into LinkedIn and browse or message people automatically: LinkedIn doesn't allow automated activity and it can block your account. You run the search, you open the profiles, you send the messages.

## Save the process
When a screening works, ask: *"Save this screening process in my brain as a recipe, without any candidate data."* The next job offer only needs the new criteria.

➡️ Practise it: [exercise 5, screen CVs](exercises/05-screen-cvs.md) and [exercise 6, LinkedIn candidates](exercises/06-linkedin-candidates.md).

⬅️ [06 · Automate a boring task](06-automate-a-boring-task.md) · 🏠 [Track 1](README.md)
