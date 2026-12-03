# Demo · From audio to brain

This is the live demo from the workshop: a voice note gets transcribed, Claude summarises it and updates the brain, and then we ask it something it only knows thanks to that note.

```mermaid
sequenceDiagram
    participant You
    participant Transcriber
    participant Claude
    participant Brain
    You->>Transcriber: 🎙️ voice note
    Transcriber->>Claude: 📝 text
    Claude->>Brain: summary in meetings/
    Claude->>Brain: updates projects/
    You->>Claude: "What did I decide and what's next?"
    Claude->>Brain: reads
    Claude->>You: ✅ answer with your context
```

To try it yourself, follow [exercise 3](../base/exercises/03-audio-to-brain.md). If you don't have a voice note at hand, use [`sample-voice-note.md`](sample-voice-note.md), a made-up transcript.

## Local transcription (optional, for the curious)
[`transcribe.py`](transcribe.py) transcribes an audio file on your own computer, without uploading it anywhere, using the Parakeet model. You don't need to understand it: ask Claude Code *"Help me run demo/transcribe.py on my voice note"* and it will install what's needed.

## Material for the other two demos
- **The draft loop:** [`email-draft.md`](email-draft.md) is what Claude wrote and [`email-sent.md`](email-sent.md) is what was actually sent. Ask Claude to compare them and turn every change into a writing rule in `brain/my-work.md`.
- **From task to skill:** [`training-sessions.csv`](training-sessions.csv) is a made-up list of training courses, with one course missing its hours and one duplicate row on purpose. Ask for the hours report per person, then: *"Turn what we just did into a skill."*
