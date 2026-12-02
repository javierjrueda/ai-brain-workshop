# 05 · Meetings and voice notes

**In one sentence:** record what's said, turn it into text, and let the AI summarise it and save it in your brain.

**Comparison:** automatic minutes that the AI remembers forever.

```mermaid
flowchart LR
    A["🎙️ Audio<br/>meeting or voice note"] --> B["📝 Transcript<br/>(text)"]
    B --> C["🤖 Claude summarises:<br/>decisions and tasks"]
    C --> D["📁 brain/meetings/<br/>2026-12-02-kickoff.md"]
    C --> E["📁 brain/projects/<br/>updated automatically"]
```

## Why it matters
Most important context **is said, not written**: on calls, in voice messages, on a walk. If you don't capture it, the AI will never know it.

## Ways to transcribe (from easiest to most your own)
- **Meeting note apps** (Granola, Otter, Fireflies, your video call's recorder): they record and transcribe on their own.
- **Phone voice notes**: the iPhone already transcribes voice notes. Copy the text and give it to Claude.
- **Local transcription** (on your computer, private and free): models like Whisper or Parakeet. Ask Claude Code to set it up for you (see [`demo/`](../demo/README.md)).

## Picking up an old conversation
Once meetings live in the brain, you can say: *"Remember my last meeting with the bakery client? Here's their new feedback. Pick it up and tell me what changes."* See the [worked example](examples/resume-a-conversation.md).

## Privacy
Always tell people you're recording. Save the **summary** in the brain, not the audio.

➡️ Practise it in [exercise 3: from audio to brain](exercises/03-audio-to-brain.md). The brain already has a recipe for it: the [`meeting-to-brain`](../brain/.claude/skills/meeting-to-brain/SKILL.md) skill.

⬅️ [04 · How a brain is organised](04-how-a-brain-is-organised.md) · ➡️ [06 · Automate a boring task](06-automate-a-boring-task.md)
