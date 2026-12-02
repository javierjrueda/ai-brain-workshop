# Exercise 3 · From audio to brain 🟡

**Goal:** get a voice note or a meeting into your brain, summarised and organised. It's the same as the live demo in the workshop.

**Time:** 15 minutes. Read [sheet 05](../05-meetings-and-voice-notes.md) first.

## Steps
1. Record a 1 or 2 minute voice note about your work: a project, an idea, a decision. (Or use the transcript of a recent meeting with no sensitive data.)
2. Get the text: the iPhone transcribes voice notes, or use your meeting app. If you have nothing at hand, use the example in [`demo/sample-voice-note.md`](../../demo/sample-voice-note.md).
3. Paste this prompt into Claude Code, followed by the text:

```
This is the transcript of a voice note of mine. Do three things:
1. Create a summary in brain/meetings/ using the _template.md template,
   with decisions and action items.
2. Update the brain files that apply (projects, about-me, my-work)
   with anything new and lasting.
3. Show me what you changed in each file.

Transcript:
[paste the text here]
```

   Shortcut: the brain includes a skill for this. You can also just say *"Use the meeting-to-brain skill with this transcript."*

4. Now ask something it can **only** know thanks to the note: *"What did I decide about X, and what's the next step?"*

## ✅ You've got it if…
- There's a new file in `brain/meetings/`.
- Some brain file was updated on its own.
- Claude correctly answers a question it couldn't have answered before.


🏠 [Track 1](../README.md)
