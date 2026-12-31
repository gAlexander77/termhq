---
title: "Getting started"
metaTitle: "Getting started with TermHQ"
weight: 10
description: "Open your first terminals, tile them, and learn the handful of shortcuts that matter."
---

A new workspace starts with a single terminal running your default shell. After
that, launching TermHQ resumes the workspace you were last in — panes, shells,
directories and layout — rather than starting over. You can change that in
**Settings → Workspaces → On startup**, or pick a different workspace from the
picker every time.

Everything else is built on two ideas: panes are tiled rather than stacked, and
the shells inside them are not owned by the window.

## Your first panes

<figure class="clip"><video class="clip-video" src="/media/clips/18-shell-picker-and-favorites.mp4" poster="/media/clips/18-shell-picker-and-favorites.jpg" width="2560" height="1440" muted loop playsinline preload="none" controls aria-label="Open a favorite folder, then right-click the terminal button to start Command Prompt beside PowerShell."></video><figcaption>Open a favorite folder, then right-click the terminal button to start Command Prompt beside PowerShell.</figcaption></figure>

The terminal button in the title bar is one button showing a terminal icon.
A click opens another pane running your default shell. A right-click, or
<kbd>↓</kbd> with the keyboard on the button, opens a list of every shell
TermHQ found on your machine:
PowerShell 7, Windows PowerShell, Command Prompt, Git Bash and each WSL
distribution on Windows; whatever `/etc/shells` reports on macOS. Your default
shell comes first, marked **Default**, with its shortcut beside it. Set apart below the
shells come **Browser**, when the title bar's globe is turned off, and, once
**Settings → SSH → SSH connections** is on, **Connect via SSH…**, which opens a
connection to another machine as a pane — see [SSH connections](/docs/ssh/).

Panes tile automatically — with two open you get two columns, with four you get a
2×2 grid. Open as many as you like; there is no limit, and the grid grows to hold
them. Drag the space between two panes to change how the room is divided.

Not every pane has to be a shell. The **globe** in the title bar — or
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> — opens a
[browser pane](/docs/browser-panes/), a real web page tiled beside your
terminals. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> opens an
[editor pane](/docs/editor/), which holds files as tabs. Both take the same
grid controls as a terminal. Terminals and editors can also
[move to another open workspace](/docs/workspaces/#moving-a-pane-to-another-workspace)
from their header menus, carrying the running process or unsaved text with them.

With no panes open, the start screen shows the TermHQ mark over a stack of
glass panes in your theme's colors, with a card for each way to begin — **New
terminal**, **Find a command** and **Workspaces** — and your favorite
directories. <kbd>Enter</kbd> opens the first card. If your panes are all stashed,
it points you back to the shelf. Workspace selection also lives at the far
right of the bottom status bar, beside Stash.

## Favorite folders

The **star** in the title bar is always available. With no favorites saved,
it opens **Add favorite folders**. Choose one or more folders in the system
folder picker, drop folders onto the card, or select suggestions from the
terminals open in this window. The start screen's **Add favorite
folders** button and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd>
(<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> on macOS) open it too.

The card keeps a steady height while you choose. The arrow keys move between
folders and controls; <kbd>Enter</kbd> performs the action named in the
footer. A longer suggestion list offers a filter. <kbd>Ctrl</kbd>+<kbd>Enter</kbd>
(<kbd>⌘</kbd>+<kbd>Enter</kbd>) selects all suggestions shown, or clears them
when all are selected. **Add favorites** saves the chosen folders; **Not
now** or <kbd>Esc</kbd> closes without saving. While filtering,
<kbd>Esc</kbd> clears the filter first.

Once saved, the star opens your favorites, and the shortcut opens the numbered
picker. Right-click a favorite for other shells and agent launchers.
**Settings → General → Favorites** manages the list and its order.

## Files and Git

<kbd>Ctrl</kbd>+<kbd>B</kbd> (<kbd>⌘</kbd>+<kbd>B</kbd> on macOS) shows and
hides the sidebar. Its **Files** tab is a file tree and its **Git** tab is
[source control](/docs/source-control/). Both look at the same folder, the
focused pane's, so they follow you from one project to the next.

The path at the top of the sidebar is how you move around: click a parent
folder to browse there, click the current folder to type a path, or right-click
any part of it for **Copy path**. While you browse, **Follow**, at the end of
the path, takes the sidebar back to the focused pane, and the pin beside it,
in outline while the sidebar follows and filled once pinned, holds Files and
Git on one folder whatever you focus. Above the tree, small tools
make a new file or folder, find files by name, fold every folder and refresh
the tree. A folder that is slow to read shows a single thin progress line
until it arrives.

The files themselves can be copied, pasted and dragged between the tree and
File Explorer or Finder; see
[Files to and from the desktop](/docs/editor/#files-to-and-from-the-desktop).

## From outside TermHQ

- **A file in File Explorer or Finder:** choose **TermHQ** from its **Open
  with** menu to open it in the editor. TermHQ never makes itself the default
  app for anything. On Windows, scripts that are meant to run (`.bat`, `.cmd` and
  `.pyw`) and `.mts` files have it under **Choose another app** instead.
- **A folder or a drive on Windows:** right-click it, or the empty space inside
  a folder, and choose **Open in TermHQ** for a terminal there. On Windows 11
  it is under **Show more options**. On a Mac, use the folder's **Open With**
  menu.
- **Any other terminal:** press **Install in PATH** in **Settings → General →
  Desktop integration**, open a new terminal, and `termhq .` opens that folder,
  `termhq notes.md` a file, and `termhq app.ts:42` a file at a line.

What you open goes to the open workspace that already has it, or that works
nearest to it, and otherwise to the window you used last. If TermHQ isn't
running, it starts. It never goes to a
[server workspace](/docs/remote-workspaces/), because the file is on this
computer.

Links work too: `termhq://` links open a file, a folder or a workspace on this
computer, and can do nothing else. A link never runs a command, types into a
terminal, or opens a file on the network.

## Make the interface comfortable

In **Settings → Appearance**, choose **Compact** or **Comfortable** interface
density and scale the app's labels and controls from 100% to 150%. Terminal and
editor text keep their own size settings, and these options work with every
theme.

The same page can put a picture, a GIF or a looping video behind your
terminals. **Background** keeps a small library — **Add…** copies a file in —
and **Transparency** (25% by default), **Blur**, **Fit** and, for a video,
**Speed** tune it. The text stays solid at any setting, and the background is
the same in every workspace, like the theme. **Show background in editor** lets
your editor panes share it, and **Frosted glass** carries it, softly blurred,
behind the sidebars, bars and pane headers; **Glass strength** sets how much of
it comes through. Both switches start off.

Two more switches live there. **Dim unfocused panes**, off by default, washes
every pane but the one you are typing into toward the background. **Animate
panes**, on by default, lets panes glide, fly and fade as they move; turn it
off and they jump straight into place.

**Backdrop blur** and **Backdrop darkness** set how the window dims and blurs
behind the command palette, the workspace picker, Settings, the Worktrees view,
and Git's History and diffs: blur from off to 12 px (2 px by default), darkness
from off to 80% (40% by default; a light theme dims more gently). The title bar
stays live above the backdrop: minimize, maximize and close still work, and the
bar still drags the window.

Once anything on the page differs from how TermHQ ships, it ends with **Reset
Appearance**, which names what it will put back and asks first. Your themes,
backgrounds and icon packs stay installed.

Need a little more room for file names or Git changes? Drag the sidebar's inner
edge to widen it. Its original width is the minimum, the maximum is bounded,
and a double-click on that edge resets it. See
[Configuration](/docs/configuration/#general) for keyboard controls.

## Layouts

Two presets live in the title bar:

- **Grid** — kept square-ish. Four panes make a 2×2, five to nine go three wide,
  ten to sixteen go four wide, and onwards from there.
- **Columns** — every terminal a full-height strip.

Each workspace remembers which of the two it uses.

Panes can also be dragged by their headers to move, swap and grow, or rearranged
entirely from the keyboard. See [Panes and layout](/docs/panes-and-layout/).

## The shortcuts worth learning first

| Action | Shortcut |
|---|---|
| New terminal | <kbd>Ctrl</kbd>+<kbd>J</kbd> |
| New browser pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> |
| New editor pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> |
| Delete the focused terminal | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> |
| Move focus between panes | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+arrow |
| Command palette | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> |
| Settings, with search focused | <kbd>Ctrl</kbd>+<kbd>P</kbd> |
| Workspace picker | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>W</kbd> |
| Jump to the newest waiting pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> |

If you only learn one, learn the command palette: it lists every action by name
with its shortcut beside it, or *unassigned* where it has none, so the rest do
not have to be memorized first. It also opens your favorite folders, shells,
agents, other workspaces, saved and recent SSH targets (once SSH is on), themes
and Settings pages, and it lists your open panes: choose one to focus it,
bringing it back from the stash shelf or out from behind a maximized pane if it
has to. With nothing typed it leads with what you ran recently.

The **Command palette** button just left of **Settings** in the title bar
opens the same list with a click.

Scopes under its search field — **All**, **Commands**, **Git**, **Panes**,
**Themes** and **Workspaces** — narrow the list to one kind of thing;
<kbd>Tab</kbd> steps through them, or start your search with a scope's name and
a space. <kbd>Ctrl</kbd>+<kbd>D</kbd> inside the palette, or its **details**
button, opens a pane beside the list that says what the highlighted row does,
its shortcut, and why it can't run right now, if it can't.

On macOS, <kbd>⌘</kbd> replaces <kbd>Ctrl</kbd> throughout — except dictation.
Every shortcut in the table is rebindable; see
[Keyboard shortcuts](/docs/keyboard-shortcuts/) for the full list and why the
app-level chords are three keys rather than two.

## Copy and paste

Selecting text and pressing <kbd>Ctrl</kbd>+<kbd>C</kbd> copies it. With nothing
selected, the same key sends the interrupt to the running program, as it should.
This is the behavior Windows Terminal uses.
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> copies unconditionally.

Paste is <kbd>Ctrl</kbd>+<kbd>V</kbd>,
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> or <kbd>Shift</kbd>+<kbd>Insert</kbd>.
On macOS it is <kbd>⌘</kbd>+<kbd>V</kbd>, and <kbd>Ctrl</kbd>+<kbd>V</kbd> goes to
the program.
What a right-click does is up to **Settings → Terminal → Right-click in a
terminal**. The default, **Automatic**, opens a menu on macOS — Copy, Paste,
Select all, Clear and Find — and on Windows copies the selection if there is
one and pastes if there is not. Either behavior can be chosen on any platform.
A right-click never copies and pastes at once.

A program that reads the mouse, such as full-screen Claude Code, Codex, vim or
tmux, gets the right-click itself. Hold <kbd>Shift</kbd> (<kbd>Option</kbd> on
macOS) to take it back for TermHQ. In such a program, <kbd>Shift</kbd>+drag
makes TermHQ's own selection, and it stays up while you move the pointer.
<kbd>Shift</kbd>+right-click, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> or
<kbd>Ctrl</kbd>+<kbd>C</kbd> copies it.

A program can also put text on the clipboard itself, as Claude Code does
beside its own copy (the terminal sequence called OSC 52); TermHQ takes it, and
never lets a program read the clipboard.

Ordinary pastes go straight in, and copying shows no receipt. A paste over
**5 KiB** asks first, showing its size with **Cancel** and **Paste anyway**:
some terminal programs take time to process a large amount of text. **Don't
ask again** explains the change before **Turn off and paste** disables this
warning. You can also change **Settings → Terminal → Warn before large
pastes** at any time.

**Confirm multi-line pastes** is a separate setting, off by default. Turn it
on to review multi-line text before it goes to the program. Neither paste
question applies to dictation.

Dropping a file onto a terminal types its path at the prompt, quoted the way
that shell reads quotes. Files can come from your file manager or from the
Files panel. Dropped on an editor pane, a file opens there instead; a browser
pane, an SSH pane or a terminal whose shell has ended refuses the drop and says
why.

## Links

A web address in a terminal's output opens with <kbd>Ctrl</kbd>+click
(<kbd>⌘</kbd>+click on macOS), in your default browser. Add <kbd>Shift</kbd> to
open it in a [browser pane](/docs/browser-panes/) beside the terminal instead.
A plain click only focuses the pane, so a link an agent printed never opens by
accident.

The file links a program prints, such as the paths Claude Code and Codex show,
open the same way. <kbd>Ctrl</kbd>+click (<kbd>⌘</kbd>+click on macOS) opens a
file in its default app and a folder in your file manager. Add
<kbd>Shift</kbd> to show a file there instead. A program or script is never
run, only shown. The hint beside the pointer says where the link really leads.

A place in a file printed as plain text, the way compilers, test runners, grep
and agents print them — `src/app.ts:12`, `src/app.ts:12:5` or
`src\app.ts(12,5):` — is a link too. <kbd>Ctrl</kbd>+click
(<kbd>⌘</kbd>+click on macOS) opens it in [the editor](/docs/editor/) at that
line, and with <kbd>Shift</kbd> shows the file in your file manager. A
relative path is read from the terminal's folder, and nothing opens when no
such file exists, so a host and port such as `example.com:443` stays text.
Not in SSH terminals, whose files are on the other computer, and not for a
path with spaces or one that starts with `~`.

## What to read next

- [Workspaces](/docs/workspaces/) — grouping terminals by what you are doing
- [Persistent sessions](/docs/persistent-sessions/) — why quitting does not kill
  your shells
- [Browser panes](/docs/browser-panes/) — a web page as a pane in the grid
- [The editor](/docs/editor/) — files as tabs, in a pane like any other
- [Running coding agents](/docs/agents/) — the parts built specifically for this
- [Dictation](/docs/dictation/) — talk a prompt into a terminal, transcribed on
  your machine
- [Worktrees](/docs/worktrees/) — separate checkouts and a terminal or agent in
  the right one
