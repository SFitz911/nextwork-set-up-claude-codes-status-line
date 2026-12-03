# Live status line in a real Claude Code session

Captured from the real Claude Code CLI (v2.1.335) running interactively in tmux on my build box, on 2026-12-02 at about 18:43 CT.
The status line was installed with `install.sh` into an isolated home directory, so no personal Claude settings were involved.
The model is a local Ollama model (qwen2.5:3b) because I don't have a Claude account. The `$0.05` is Claude Code's own price estimate for the tokens; nothing was billed.

Terminal capture (bottom of the screen):

```text
❯ Say hello in one short sentence.
● Hello, I'm Claude Code. How can I assist you with your project today?
✻ Baked for 1m 48s · done 6:43 PM
────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
❯
────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
  qwen2.5:3b │ sldemo │ ⎇ feature/statusline-demo │ ctx 1% │ $0.05
  ⏵⏵ auto mode on (shift+tab to cycle)
```

The status line is the line that starts with `qwen2.5:3b │ sldemo`: model │ folder │ git branch │ context used (green under 50%) │ session cost.

The exact JSON that Claude Code piped to the script during this session is saved as [`tests/fixtures/real-session-2.1.335.json`](../tests/fixtures/real-session-2.1.335.json), and the verification renders it again.
