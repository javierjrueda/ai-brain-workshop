# Exercise 9 · AI radar for your field 🟠

**Goal:** a small agent that follows AI news about **your** tools and tells you what's worth trying.

**Time:** 20 minutes.

## Example: AI in 3D and CAD
A product designer works with **SolidWorks, Fusion 360, Rhino and Blender**. The companies behind them keep adding AI features, and the community builds **MCP servers** that let Claude control the program directly (for example, there are open-source MCP servers for Blender and Rhino: you describe a shape and Claude builds it). He wants to know, every two weeks, what's new and what he can try in 15 minutes.

Other fields: Figma or Adobe for designers, Excel or your HR tool for office work, your CRM for sales.

## Steps
1. Add your tools to `brain/my-work.md` if they're not there.
2. Paste this prompt:

```
Read my brain. I want an "AI radar" for my work: find recent AI news
related to the tools I use and my field, including official AI
features from the companies and community MCP servers for those
tools. For each item tell me:
- what it is, with the official link,
- whether it's useful for me (yes / no / maybe) and why,
- how I could try it in 15 minutes,
- whether it's free, paid, or needs something installed.
Save the result in brain/radar/YYYY-MM-DD.md.
```

3. Pick one item marked "yes" and try it. If it needs installing (an add-on, an MCP server), ask Claude to guide you step by step and explain what each step does. Install only from the official page or the project's own repository.

## Be careful with MCP servers
An MCP server gives Claude new powers inside a program. That's great for a 3D model; it also means it can change or delete things. Try it on a copy of a file, never on your only version of a client project.

## ✅ You've got it if…
- You have a radar file with news filtered for you, each item with a link.
- You've tried at least one.

**Next level:** combine it with your [personal AI tutor](12-personal-ai-tutor.md): *"Teach me the new feature from my last radar, step by step."*

🏠 [Track 1](../README.md)
