---
name: meeting-to-brain
description: Turn a meeting or voice note transcript into a summary in meetings/ and update the brain files it affects. Use when the user pastes a transcript or says "save this meeting".
---

# Meeting to brain

1. Read `CLAUDE.md` and `about-me.md` to know who the user is.
2. Create `meetings/YYYY-MM-DD-short-title.md` from `meetings/_template.md`, in English:
   summary, decisions, action items with owner and due date.
3. Find the projects and clients the meeting is about. Update their files with
   anything new and lasting (status, decisions, next steps). Link the meeting summary from them.
4. If something sensitive came up (prices, contact details), put it in `personal/`
   and leave a breadcrumb line.
5. Show the user a short list of every file you changed and what changed.
