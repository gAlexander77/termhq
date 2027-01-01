<p align="center">
  <img src="site/public/readme-banner.png" alt="TermHQ" width="1080">
</p>

<h1 align="center">The terminal multiplexer for AI coding agents</h1>

<p align="center">
  <a href="https://termhq.dev/download/"><img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-0078D4?style=flat-square&logo=windows&logoColor=white"></a>
  <a href="https://termhq.dev/download/"><img alt="macOS — Apple silicon" src="https://img.shields.io/badge/macOS-Apple%20silicon-000000?style=flat-square&logo=apple&logoColor=white"></a>
  <a href="https://termhq.dev/docs/under-the-hood/"><img alt="Built with Rust" src="https://img.shields.io/badge/Built_with-Rust-CE422B?style=flat-square&logo=rust&logoColor=white"></a>
  <a href="https://github.com/gAlexander77/termhq/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/gAlexander77/termhq?style=flat-square&label=release&color=111111"></a>
</p>

Run **Claude Code** and **Codex** side by side in TermHQ. Give each task its own
Git worktree, preview your app beside the code, and send feedback straight from
the diff to the agent that wrote it.

**Close the window and your agents keep working.** Reopen TermHQ to reconnect
to the same running shells.

<p align="center">
  <strong><a href="https://termhq.dev/download/">Download TermHQ</a></strong> ·
  <a href="https://termhq.dev/docs/getting-started/">Get started</a> ·
  <a href="https://termhq.dev/docs/">Documentation</a> ·
  <a href="https://github.com/gAlexander77/termhq/releases/latest">Latest release</a> ·
  <a href="https://termhq.dev/">Website</a>
</p>

![TermHQ restores four stashed panes. Claude Code explains a live dashboard while two terminals run benchmarks and log requests.](.github/termhq.gif)

## Run two tasks on the same repo

Say you’re adding a dashboard filter when a bug report comes in about slow
API requests. Here’s how to work on both at once.

1. **Give each task its own branch.** Leave Claude Code working on the filter.
   Create a [Git worktree](https://termhq.dev/docs/worktrees/#create-a-worktree)
   for the bug fix and launch Codex there. Each branch has its own files.
2. **See who needs you.** Keep the dashboard open in a
   [browser pane](https://termhq.dev/docs/browser-panes/) beside your terminals.
   The [Agents sidebar](https://termhq.dev/docs/agents/#the-agents-sidebar)
   shows which agents are working, blocked, or done across your workspaces.
   Click an agent to jump to its pane.
3. **Review the fix.** Select lines in the Git diff and
   [add comments](https://termhq.dev/docs/source-control/#comment-on-a-diff).
   TermHQ puts your feedback, file paths, and line numbers into one prompt.
   Read it, send it to Codex, then stage the hunks you want to keep.

[Watch Claude Code and Codex work side by side](https://termhq.dev/media/clips/agents-in-parallel.mp4) ·
[Watch a diff review](https://termhq.dev/media/clips/16-review-the-diff.mp4)

## Pick up where you left off

A [Rust background process](https://termhq.dev/docs/under-the-hood/) owns your
shells. By default, you can quit TermHQ while a test suite runs, reopen it,
and see the latest output in the same pane. Multiplexing is built in, so you
can use PowerShell, Command Prompt, Git Bash, WSL, or your Mac’s shell without
setting up tmux.

Restarting your computer or installing a TermHQ update ends running processes.
Your layout and working directories return with fresh shells.
[See what survives a restart](https://termhq.dev/docs/persistent-sessions/).

## Work across panes and machines

- **Hand off a review.** Connect agents over [MCP](https://termhq.dev/docs/agent-tools/#handing-off-a-task)
  so Claude Code can ask Codex to review a change in another pane. By default,
  you see the task and approve it before TermHQ sends it.
- **Edit and preview.** Tile the [editor](https://termhq.dev/docs/editor/),
  a live browser, and terminal panes in one workspace. Stash a busy terminal
  to make room while its command keeps running.
- **Connect over [SSH](https://termhq.dev/docs/ssh/).** Open a shell on another
  machine with your existing OpenSSH keys and config. With
  [remote workspaces](https://termhq.dev/docs/remote-workspaces/) (local network
  preview), you can also open your desktop’s workspace from your laptop while
  the agents and builds run on the desktop.
- **Dictate a prompt.** Download or import a speech model in **Settings → Voice**
  to [transcribe speech locally](https://termhq.dev/docs/dictation/).

## Install TermHQ

[Download TermHQ](https://termhq.dev/download/) for **Windows 10/11 (x64)** or
**macOS (Apple silicon)**. Linux support is pending.

The Windows installer has no verified publisher certificate. The macOS app has
an ad-hoc signature and is not notarized by Apple. See the
[installation guide](https://termhq.dev/docs/installation/) for SmartScreen
and Gatekeeper instructions.

Open your project folder and choose an agent from the terminal pane header,
or type its usual command. TermHQ uses the CLIs and accounts you already have.
Launchers include Claude Code, Codex, OpenCode, Gemini CLI, and GitHub Copilot CLI.
[Set up your agents](https://termhq.dev/docs/agents/).

### Keyboard shortcuts

| Action | Windows | macOS |
|---|---|---|
| New terminal | `Ctrl+J` | `⌘+J` |
| New browser pane | `Ctrl+Shift+B` | `⌘+Shift+B` |
| New editor pane | `Ctrl+Shift+E` | `⌘+Shift+E` |
| Command palette | `Ctrl+Shift+P` | `⌘+Shift+P` |

You can rebind [keyboard shortcuts](https://termhq.dev/docs/keyboard-shortcuts/)
or turn on **Ultra focus** to pass shortcuts through to programs like Vim.

### Themes

Choose a built-in theme, create your own, or install VS Code color and icon
themes from Open VSX. [Explore theming](https://termhq.dev/docs/theming/).

<details>
<summary>See TermHQ in Dracula and Monokai</summary>

#### Dracula · Marketplace

![TermHQ on Windows with the Dracula VS Code theme installed through its integrated marketplace.](site/src/assets/screenshots/termhq-dracula.png)

#### Monokai · Marketplace

![TermHQ on Windows with the Monokai VS Code theme installed through its integrated marketplace.](site/src/assets/screenshots/termhq-monokai.png)

</details>

## Help and feedback

[Report a bug or request a feature](https://github.com/gAlexander77/termhq/issues).
For bugs, include your OS, TermHQ version, steps to reproduce, and what you
expected to happen.

[Documentation](https://termhq.dev/docs/) ·
[Troubleshooting](https://termhq.dev/docs/troubleshooting/) ·
[Changelog](CHANGELOG.md) ·
[All releases](https://github.com/gAlexander77/termhq/releases)

## Privacy

TermHQ runs locally. Voice transcription happens on your machine. Browser panes
connect to the sites you open, and coding agents use their own services and
privacy policies. Speech models and [Open VSX](https://open-vsx.org/) themes
are optional downloads. You can turn off automatic update checks in
**Settings → General → Updates**.

## About this repository

This is the official home for TermHQ releases, documentation, the website,
and issue reports. The desktop application source is maintained privately.

## License

Licensing is not final. A license file will be added to this repository. Until
then, the releases are free to download and use as they are.
