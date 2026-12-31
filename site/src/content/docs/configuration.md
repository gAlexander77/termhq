---
title: "Configuration"
weight: 70
description: "Where TermHQ keeps its settings, every setting you can change, and how config files behave across versions."
---

Everything configurable lives in **Settings**. <kbd>Ctrl</kbd>+<kbd>P</kbd>
(<kbd>⌘</kbd>+<kbd>P</kbd> on macOS) opens it with the search box already focused,
so you type the setting you want instead of hunting through categories. The same
chord — or <kbd>Esc</kbd> — closes it; in the search box, <kbd>Esc</kbd> first
clears what you typed.

Typing lists the settings that match under the search box, grouped by category,
each with the card or section it sits in beside it. Move through the list with
<kbd>↑</kbd> <kbd>↓</kbd>; <kbd>Enter</kbd> or a click goes to the setting — its
page opens, a folded section unfolds on the way, and the row scrolls into view
and flashes once, with the keyboard on it. The page behind the list stays as it
was until you pick one.

Search accepts several words in any order, such as **Interface scale** or
**scale interface**, each matching from the start of a word. You can combine a
category with a setting name, settings inside folded advanced sections are
found too, and a shortcut can be found by its chord as well as its name. If
nothing matches, the list says so.

The categories run General, Workspaces, Appearance, Terminal, Browser, SSH,
Remote, Editor, Agents, MCP, Git, Voice, Files, Shortcuts and About — the order
this page follows.
Each one groups its settings into cards, and on/off settings are switches.

Settings are written to a JSON file you can also edit by hand.

## Where it lives

| Platform | Path |
|---|---|
| Windows | `%APPDATA%\dev.termhq.app\config.json` |
| macOS | `~/Library/Application Support/dev.termhq.app/config.json` |
| Linux | `~/.config/dev.termhq.app/config.json` |

Alongside it, in the same directory:

| Item | Contents |
|---|---|
| `themes/` | Your own and imported color themes, plus the commented `_template.jsonc` |
| `icons/` | Installed file-icon themes |
| `backgrounds/` | The pictures and videos you added as backgrounds — copies, so they keep working when the originals move |
| `logos/` | Cached artwork for installed marketplace extensions, so the Installed list has pictures offline |
| `models/` | Downloaded and imported speech models for dictation |
| `sessions/` | One JSON per window slot: the saved state of each workspace |
| `recovery/` | Unsaved editor text, mirrored so a crash cannot take it |
| `avatars/` | Committer pictures for Source Control's History, cached after the first fetch |
| `ssh-profiles.json` | Saved SSH profiles and recent targets — hosts, users, ports and key file *paths*, never a password, passphrase or key |
| `config.pre-import.json` | Your settings as they were before the last import, which **Restore backup…** puts back |
| `config.json.broken-…` | A settings file TermHQ could not read, kept aside under the UTC time it was found (see below) |
| `pty-host.log` | A log file, useful to attach to a bug report |

## Missing keys are filled in

Any key absent from `config.json` takes its default. A config written by an older
TermHQ keeps working after an update — new settings appear with their defaults
rather than the file needing a migration, and hand-editing cannot break startup
by leaving something out.

The same applies in reverse: a key TermHQ no longer recognizes is ignored, and
dropped the next time the file is written.

## An unreadable file is kept

A file that is not valid JSON — or holds a value of the wrong type — does not
stop TermHQ from opening. It starts with default settings, keeps your file as
`config.json.broken-` followed by the UTC time, such as
`config.json.broken-2026-09-23T101500Z`, and shows **Your settings file couldn't
be read** with the error, where the copy went, **Open folder** and **Dismiss**.
Nothing you had is lost: with TermHQ closed, fix what the error points to and
put the file back as `config.json`. Save it as UTF-8: a file in another text
encoding, such as UTF-16, is kept the same way.

If the file stops parsing while TermHQ is running, the next saved change keeps a
copy the same way before it writes a fresh file.

## Exporting and importing settings

**Settings → General → Import and export** moves your preferences between
installations, or keeps a copy of them. **Export settings…** lets you pick the
sections to include, can take the changed settings only, and saves a JSON file
or copies it with **Copy JSON**.

**Import file…**, or **Paste** for JSON you copied, opens a review before
anything changes. Each setting is listed by the name it has in Settings, with
its value now and the value it would get, and a checkbox to leave it out.
Launchers and language servers show the commands they bring, since TermHQ will
run them: only import files you trust. Anything that can't be used is listed
with the reason and skipped, so a file from an older or newer TermHQ still
brings in the rest. Settings the file doesn't name stay as they are.

The settings you had are backed up before an import applies. **Restore backup…**
puts them back to just before the last import. There is one backup, the newest.

What belongs to one computer never goes into a file, and never comes out of one:
folders and favorites, the default shell, the microphone, the SSH client and
everything under [Remote](#remote). A settings file can never turn sharing on.
Theme files, backgrounds, icon packs, speech models and workspaces aren't
included either.

### Shortcuts on their own

**Export shortcuts…**, in the same card and in **Settings → Shortcuts**, saves
the shortcuts you changed (**Custom only**) or **All shortcuts**. **Import
file…** and **Paste** beside it read that file, or take the shortcuts out of a
whole settings file. **Merge** keeps your other shortcuts as they are;
**Replace** puts them back to their defaults. When a file comes from a Mac and
you are on a PC, or the other way around, **Remap Cmd and Ctrl** swaps the two.
If two actions would end up on one chord, the review names both before you apply.

## Editing by hand

A change you make in Settings saves only the keys that changed. TermHQ re-reads
`config.json`, replaces those keys and writes the file atomically, so a hand
edit to any other key survives.

A change also reaches every open window immediately — change the theme, a
favorite or a shortcut in one workspace and the others follow. Three things
stay with each window: whether the sidebar is showing, its extra width, and the
Grid or Columns layout. They still save, as the starting point for the next new
window, but they never rearrange a window you are working in.

Open windows do not re-read the file, though. A hand edit takes effect the next
time TermHQ starts, and a key you edit by hand while it runs is overwritten if
you then change the same setting in the app. Closing TermHQ first is still the
simple way to edit it.

Settings' header says where saving stands after a change: **Saving…** while
it is written, then **Saved** for a moment before it fades, or **Not saved**
when a write failed. **Not saved** stays until a write succeeds, and is there
again if you close Settings and open it. A change that was not saved stays
active in the window, and the row you changed is marked; press **Not saved**
for the reason and **Retry**. Once Settings is closed, the status
bar says **Settings weren't saved**, with **Retry**.

Keys are camelCase.

## What you can change

### General

- **Default shell** — used by the **+** button, <kbd>Ctrl</kbd>+<kbd>J</kbd> and
  favorites. Unset means the first shell detected.
- **Default terminal folder** — choose the starting folder for new local
  terminals across workspaces, including the first terminal in a fresh
  workspace and alternate shells. **Use home folder** restores the existing
  default. Favorites, restored terminals, clones that keep their directory
  and open-here actions keep their specific folders. Existing terminals and
  SSH destinations do not move.
- **Undo closing a terminal** — which close paths park a terminal instead of
  ending it: **Shortcut and the pane's × button** (the default), **Keyboard
  shortcut only**, or **Off — close immediately**. A parked terminal keeps
  running out of sight, so **Undo** in the status bar brings back the
  program and its scrollback exactly as they were.
- **Undo window** — shown while undo is on: how many seconds, 3 to 60, a
  parked terminal waits before its shell is actually killed. Default 5. A
  workspace you delete in the workspace picker waits as long under its
  **Undo** chip, while the picker stays open.
- **When a shell exits on its own** — keeps failed shells' panes open by
  default so you can read and copy their output. Press Enter to close the ended
  pane. You can choose to always keep ended panes or always close them instead.
- **Clone keeps directory** — whether duplicating a pane opens in the source
  pane's directory. Default on. Off uses **Default terminal folder**, or home
  when that setting is unset.
- **Clone starts the agent too** — default on. Duplicating a terminal with an
  agent running in it starts the same agent in the copy, as a fresh session
  from its launcher in **Settings → Agents**. Off, or for an agent with no
  launcher, the copy is a plain shell. A right-click on the clone button
  chooses for one copy, whatever this says. See
  [A second agent beside the first](/docs/agents/#a-second-agent-beside-the-first).
- **Sidebar (files & git)** — whether the Files and Source Control sidebar is
  showing. This switch, the sidebar button beside Settings in the title bar and
  <kbd>Ctrl</kbd>+<kbd>B</kbd> (<kbd>⌘</kbd>+<kbd>B</kbd> on macOS) are the same
  switch, and wherever you leave it is where the next launch starts. It also
  follows the grid on its own: the file tree reads the focused terminal's
  directory, so it leaves when your last terminal does, and the next one does
  not bring it back until you open it again. Switched off by hand, it stays
  shut as well, including while you move between terminals, until you switch
  it back on.
- **Keep sidebars open on an empty workspace** — default off. Without it, when
  a workspace's last pane closes, both sidebars close, and the next pane does
  not bring them back: open them with their buttons or shortcuts. On, an empty
  workspace neither closes them nor keeps them shut.
- **Sidebar side** — left or right. The sidebar button in the title bar mirrors
  itself to show which side the sidebar occupies.
- **Sidebar extra width** — gives the Files and Source Control sidebar more
  room, up to 338 extra pixels before interface scaling. Drag its inner edge to
  resize it, or use this slider. The original width is the minimum, the maximum
  adapts to narrow windows, and your choice is remembered. Double-click the edge
  to reset; with the edge focused, use the left/right arrows to resize,
  <kbd>Home</kbd> to reset or <kbd>End</kbd> for the maximum. Its highlight appears
  after a brief hover, so passing over the edge does not light it up.
- **Favorite directories** — your starred directories, in order. Drag a row by
  its grip, focus the grip and use the arrow keys (<kbd>Home</kbd> and
  <kbd>End</kbd> jump to either end), or use the up and down buttons.
  **Add folder…** adds one through the system's folder dialog and says so if it
  already is a favorite. Removing one asks first: the **×** turns into a red
  **Remove?**, and only that click removes it. One order drives the title bar
  dropdown, the welcome list *and* the number keys — only the first ten get a
  number — so there is never a second ordering to keep in sync. Favorites are
  stored shell-agnostically: opening one spawns whatever your default shell is
  at the time you click, not the one that starred it.
- **System tray icon** — in the **Desktop integration** card, default off. An
  icon in the system tray (the menu bar on a Mac) with your workspaces, **New
  workspace** and **Quit**. A click brings back the window you used last.
- **Install `termhq` command in PATH** — **Install in PATH** makes `termhq .`
  and `termhq <file>` work in terminals outside TermHQ, and **Remove from
  PATH** takes it out again. Remove it before you uninstall TermHQ. See
  [From outside TermHQ](/docs/getting-started/#from-outside-termhq).
- **Send startup reports** — under **Privacy**, on by default. Each start sends
  one anonymous report naming only the operating system and the app's
  version, which is how launches are counted. Off sends nothing, cancels a report still on its way, and stays
  off for every later start. See
  [What reaches the network](/docs/under-the-hood/#what-reaches-the-network).
- **Import and export** — save, review and restore settings or shortcuts. See
  [Exporting and importing settings](#exporting-and-importing-settings) for
  what a file includes and how the review works.

Grid or Columns is not a row here. It is the switch in the title bar, or the
**Switch between Grid and Columns** action — unassigned by default, so bind it
under **Shortcuts** or run it from the command palette. Each workspace keeps its
own mode; the `layout` key in `config.json` is only the mode a new window starts
in, and it is not synced to windows already open.

### Workspaces

- **On startup** — resume the most recent workspace, show the picker, or start a
  new one. Default: most recent. A taskbar jump-list click overrides it for that
  launch.
- **Open a terminal in new workspaces** — whether a workspace with nothing to
  restore starts with one default terminal or on the start panel. Default on.
  Turning it off is also what makes a workspace you opened, looked at and closed
  clean up after itself, since a workspace closed with no terminals in it is
  deleted rather than kept.
- **Restore session on startup** — reopen your last panes with their shells,
  directories, layout, zoom and titles. Default on. Off means every launch starts
  fresh — with one default terminal, or empty if you turned the setting above
  off — and anything still alive from last time is ended.
- **Keep shells running after close** — closing the window leaves its shells
  running in the background, and the next launch picks them up. Default on. Needs
  session restore to do anything.
- **Open workspaces in** — where a workspace you pick in the app opens: **A
  window of their own** (the default) or **This window**, which lets go of the
  workspace it has, as closing it would, and opens the one you picked. A
  right-click on a workspace in the picker opens it the other way that once. A
  workspace already open in a window is brought forward either way. See
  [In this window or a new one](/docs/workspaces/#in-this-window-or-a-new-one).
- **Stashed panes stay stashed** — see
  [Persistent sessions](/docs/persistent-sessions/). Default **off**.
- **Ask before closing this window from the picker** — default on. In the
  workspace picker, <kbd>Ctrl</kbd>+<kbd>W</kbd> (<kbd>⌘</kbd>+<kbd>W</kbd>
  on macOS) closes the highlighted workspace's window. This setting asks
  first when that is the window you are using. The unsaved-editor question
  still applies, and **Keep shells running after close** decides whether
  its terminals continue. See [Closing a workspace window](/docs/workspaces/#closing-a-workspace-window).

### Appearance

- **Interface density** — **Compact** keeps the default spacing;
  **Comfortable** gives buttons and rows larger click targets. Neither changes
  terminal or editor text size.
- **Interface scale** — 100% (default), 110%, 125% or 150% for app labels and
  controls. Terminal fonts, editor fonts and browser-page zoom keep their own
  settings. Density and scale work with every theme.
- **Dim unfocused panes** — default off. Washes every pane but the focused one
  toward the theme's background, so the one you are typing into stands out even
  in a theme whose focus edge is subtle. The dimmed panes still take clicks.
- **Always show pane buttons** — default off. A pane's header shows its buttons
  while you use the mouse in that pane, and puts them away once the mouse has
  rested in one spot for five seconds or has left. On, every pane shows them all
  the time. See [The pane header](/docs/panes-and-layout/#the-pane-header).
- **Frosted glass** — default off. Carries your background, softly blurred,
  behind the sidebars, the title bar, the status bar and the pane headers, with
  a denser glass on menus and Settings. Without a background it takes a soft
  sheen from the theme's accent. See
  [Frosted glass](/docs/theming/#frosted-glass).
- **Glass strength** — shown while Frosted glass is on and a background is
  chosen. How much of the picture's color comes through the glass: 0–40%,
  default 18%. 0% is the plain theme color.
- **Backdrop blur** — how much the window behind softens while the command
  palette, the workspace picker, Settings, the [Worktrees](/docs/worktrees/)
  view, History or a Git diff is open: off to 12 px, default 2 px. Off keeps
  it sharp; the dimming stays either way.
- **Backdrop darkness** — how dark that window turns: off to 80%, default 40%.
  A light theme dims more gently at the same setting. Either slider changes the
  window behind Settings as you drag it.
- **Theme** and **Terminal theme** — the second can point at a different theme,
  so the terminal palette and the interface need not match; **Match app theme**
  keeps them together and leads its list. Both lists start with the built-in
  themes, **Default** first, then each installed pack. Both are searchable;
  see [Theming](/docs/theming/) for
  previews and theme-pack variants. Under the Theme picker, a strip shows
  every look as a small tile drawn in its own colors: arrow along it to try
  one on the whole window, and <kbd>Enter</kbd> or a click keeps it;
  <kbd>Esc</kbd> or leaving the strip puts back the theme you had. Its last
  tile, **Browse more…**, opens the Marketplace, and so does **Manage themes →
  Marketplace & installed…**: a page inside Settings for theme packs from Open
  VSX. The **Appearance** link at its top, or <kbd>Esc</kbd>, returns to
  Appearance.
- **Improve downloaded themes** — **Ask at each download** (the default),
  **Always** or **Never**. Fixes text, outlines and buttons that are hard to see
  in a downloaded theme, and a missing highlight color, with the theme's own
  colors and without changing its file. Always and Never decide for every
  download; one theme can still be switched after. While the theme you are using
  has something to improve, a switch named after it sits above **Terminal
  theme**. Themes you make are never changed. See
  [Improving a downloaded theme](/docs/theming/#improving-a-downloaded-theme).
- **Chrome finish on logo** — default on. Off gives the start screen's logo
  and working agent icons solid theme colors, with no reflection.
- **Background** — a picture, a GIF or a looping video behind your terminals.
  The card shows your backgrounds as tiles: **None**, each one you have added,
  and **Add…**, which copies a file into your `backgrounds/` folder and applies
  it. Pictures can be PNG, JPEG, WebP, GIF, AVIF or BMP, and videos MP4, WebM or
  M4V, up to 1 GB. Videos play muted and looping, and pause while the window is
  hidden. A tile's **×** deletes that file from the folder, after the same
  **Remove?**. Files you drop into the folder by hand are listed too. One
  background serves every workspace, like the theme. Once one is chosen, these
  appear:
  - **Transparency** — how much of the background shows through the terminals,
    0–100%, default 25%. Text stays solid at any value.
  - **Show background in editor** — default off. Editor panes share the same
    background, transparency, blur and fit, in Markdown reading and split views
    too. Off gives the editor its theme's background back.
  - **Improve text contrast** — default on. Makes faint text easier to read
    against the terminal theme while a background is showing. Off keeps the
    exact colors chosen by the CLI. With **Show background in editor** on, the
    editor's comments and line numbers get the same help, and the background is
    toned down behind its text. It updates open panes immediately; a bright
    picture may still need less transparency.
  - **Blur** — 0–20 px, default off.
  - **Fit** — **Fill** (the default) covers the grid and crops what does not
    fit; **Fit** shows all of it, on the terminal's background color.
  - **Speed** — for a video or a GIF: from a quarter pace to double, default
    normal. On Windows a GIF follows it too; on macOS a GIF plays at its own
    pace and gets no Speed row.

  See [Backgrounds](/docs/theming/#backgrounds) for how one meets a theme.
- **Pane style** — how terminals sit in the grid: **Spaced** (small gaps and
  rounded corners, the default) or **Boxy** (no gaps, square corners — the
  tiling-window-manager look). Borders stay in both, so two terminals never
  read as one. In Boxy the sidebars line up with the panes, and Files and Git are
  square tabs.
- **Resize panes by dragging** — default on. Off gives every pane an equal share
  and takes the handles away, which is the grid exactly as it was before the
  feature existed. Your proportions are remembered either way, so turning it
  back on returns the layout you had rather than a blank one. Opening or closing
  a pane resets them regardless of this setting — that rule belongs to
  [resizing](/docs/panes-and-layout/#resizing-panes), not to the toggle.
- **Animate panes** — default on. Panes glide into place when they swap, move
  or resize; a maximized pane grows from its cell to fill the grid and shrinks
  back when restored; a new pane settles into its cell and a closed one fades
  from its place; a stashed pane flies into the shelf's count and back out. The
  sidebar slides in and out, and a workspace fades in once it has opened. The
  command palette, the workspace picker, the move-to-workspace picker,
  favorites setup, Settings, the Worktrees view, History and the Git diff
  rise into place and fade as they close. Off, everything jumps
  straight to where it goes, and those simply appear and go. Reduced motion in
  your system settings turns it off too.
- **Move between panes in fullscreen** — default on. While a pane is
  maximized, the focus shortcuts step to the next pane in that direction,
  filling the grid with it, and a small map of the grid shows where you are,
  fading a moment after the last step. Off, a maximized pane holds still: the
  focus shortcuts do nothing until you restore the grid. See
  [Keyboard shortcuts](/docs/keyboard-shortcuts/#layout).
- **Show position numbers while arranging** — default on. While you arrange
  panes (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd>), every cell of the grid
  carries a number you can type to go straight there. Off hides the numbers for
  a cleaner grid; the arrows, clicking a cell and <kbd>Tab</kbd> keep working.
  See [Arranging from the keyboard](/docs/panes-and-layout/#arranging-from-the-keyboard).
- **Git diff view** — side by side or stacked; the same setting as **Diff
  layout** under **Git**.
- **Default font size** — 11 to 18 px, the base text size for every terminal.
  Zooming a single pane is an offset on top of it, so changing it here moves
  them all and keeps each pane's own zoom. The font itself, the cursor style and
  cursor blink are under **Terminal**.
- **File icons** — the icon set the file tree draws with: built-in (colored by
  type) or an installed pack. It previews as you browse the list. **Manage icon
  packs → Marketplace & installed…** opens the Marketplace's icon packs.
- **Folders** — **Themes folder**, **Icons folder** and **Backgrounds folder**
  open those directories. Drop a theme, an icon pack or a background in by hand
  and reopen Settings to see it.

Once any of these differs from how TermHQ ships, the Appearance category ends
with a count of the changed settings and a **Reset Appearance** button. It names
each setting it will put back and asks first; your backgrounds, themes and icon
packs stay installed.

The [status bar](/docs/panes-and-layout/#the-status-bar) is always visible. Its
space stays reserved, so waiting notices and recovery controls do not resize
the pane grid. Waiting-pane visibility is configured under **Agents**, below.

### Terminal

- **Font** — the list is the monospaced fonts actually installed on the
  machine; **Custom…** takes any other family by name. A chosen family sits in
  front of the shipped stack, so a missing glyph still renders monospaced.
- **Cursor style** — block, bar or underline — and **Cursor blink**, on by
  default. Output holds the cursor lit and restarts the blink, so it stays solid
  while you type or a program prints and blinks only when the pane is quiet, as
  in Windows Terminal. After five idle minutes it rests steady.
- **Cursor in other panes** — default off. Off shows no cursor in a pane the
  keyboard is not in, as Windows Terminal does. On draws an outline cursor there.
- **Modern Unicode widths** — Unicode 11 width tables, so emoji and CJK measure
  two cells and the box art agent CLIs print stays aligned. Default on; turn it
  off only for an older program that assumes the legacy character widths.
- **Warn before large pastes** — default on. A paste over 5 KiB of UTF-8 text
  shows its size and asks **Cancel** or **Paste anyway**. **Don't ask again**
  opens a second step: **Keep warnings**, or **Turn off and paste**. This is
  independent of multi-line confirmation and applies to keyboard and
  right-click paste. Dictation bypasses both paste questions.
- **Ask before pasting a large paste twice** — default on. Pasting the same
  text over 5 KiB into the same pane again within 10 seconds asks **Paste this
  again?** first, with **Cancel** focused and **Paste again**. Smaller pastes
  never ask. Off lets a duplicate queue behind a paste the program is still
  taking in.
- **Confirm multi-line pastes** — **Never** (the default) skips this question.
  **Every multi-line paste** asks first, with the number of lines. A single line
  never triggers this question; it can still trigger the large-paste warning.
  This applies to keyboard and right-click paste alike. A settings
  file from an older version that says `auto` behaves as **Never**.
- **Right-click in a terminal** — **Automatic** (the default) opens a menu on
  macOS and copies or pastes elsewhere. **Open a menu** always shows Copy,
  Paste, Select all, Clear and Find. **Copy the selection, else paste** is the
  Windows console habit: with text selected a right-click copies it, with
  nothing selected it pastes. Either way, a program that reads the mouse
  (full-screen Claude Code, Codex, vim, tmux) gets the right-click itself.
  Hold <kbd>Shift</kbd> (<kbd>Option</kbd> on macOS) to have TermHQ take it.
- **Zoom controls (Ctrl+scroll)** — whether <kbd>Ctrl</kbd>+scroll
  (<kbd>⌘</kbd>+scroll on macOS) over a pane resizes its text. Default on. The
  keyboard zoom keys work either way.
- **Follow terminal titles** — pane headers show the title the running program
  reports (OSC 0/2) rather than the shell name. Default on. A title you set by
  hand always wins.
- **Kitty keyboard protocol** — default off. On, an xterm.js terminal answers a
  program that asks for the Kitty keyboard protocol, so the program can tell
  apart keys that otherwise send the same thing, such as
  <kbd>Shift</kbd>+<kbd>Enter</kbd> and <kbd>Enter</kbd>, which agents read as a
  new line. Nothing changes for a program that does not ask, and a program has
  to be started again to ask. A Ghostty terminal always answers, whatever this
  says. On macOS, <kbd>⌘</kbd> chords stay TermHQ's while a program has the
  protocol on. The Windows console does not pass the request on, so nothing
  changes for a shell that runs on Windows.
- **Terminal engine** — what draws a terminal and reads what programs send it.
  **xterm.js** is the default. **Ghostty (preview)** runs libghostty, the
  terminal core of the Ghostty terminal, under TermHQ's own renderer. The
  choice applies to terminals opened from then on; the ones already open keep
  their engine until the window is next opened, so the two can sit side by
  side; a terminal whose engine is not the one chosen here carries a small tag
  in its header with its engine's name. Both give the same columns and rows for
  the same font, and a key sends
  your shell the same thing from either. In the preview, find in a Ghostty
  terminal is plain text in any letter case, and there is no screen-reader
  support yet.
- **GPU terminal rendering** — draws the terminal on the graphics card, so box
  art and block characters land exactly in their cells.
  Default on; the escape hatch if the renderer runs out of memory on a very long
  agent session. Applies to newly opened panes, and to xterm.js terminals only:
  a Ghostty terminal draws with its own renderer.
- **Scrollback lines** — lines retained per terminal, 1,000 to 20,000, default
  8,000. Memory scales with this times the number of open panes.

### Browser

Settings for [browser panes](/docs/browser-panes/).

- **Search engine** — where a browser pane's URL bar sends anything that is not
  a web address: DuckDuckGo (the default), Google, Bing or Brave. Web addresses
  and localhost ports are never searched; they open directly.
- **New panes open** — what <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> lands
  on. Takes anything the URL bar takes, so `localhost:3000` puts every new pane
  on your dev server. Empty means a blank pane with the URL bar focused. A pane
  opened by a page — a link that wanted a new tab — keeps its own address, and
  so does a clone.
- **Browser button on the titlebar** — default on: the globe in the title bar,
  right of the favorites star, that opens a browser pane in one click. Off takes
  the button away and puts a **Browser** row in the **+** button's shell list
  in its place; the chord and the command palette open one either way.
- **Warn before the tenth browser pane** — default on. Each browser pane is a
  native webview with its own renderer process, so ten live pages are a real
  memory and CPU load; opening a tenth onto the grid asks first, with *Open
  anyway* and *Don't warn again*. Stashed panes are not counted. Off skips the
  ask.
- **Sound in new panes** — default on. Off means new browser panes start muted;
  the speaker in each pane's header unmutes that one page and stays visible
  while it is muted, so silence is never a mystery. Muting works on Windows, and
  on macOS where the system's WebKit supports page audio control; where it does
  not, pressing the speaker says so instead.

### SSH

Settings for [SSH connections](/docs/ssh/).

- **SSH connections** — default off. On adds **Connect via SSH…** to the bottom
  of the **+** button's shell list and lets the command palette's **Connect via
  SSH** run; off, the palette still lists it but refuses, saying where to turn
  it on. SSH panes that already exist keep working either way — reconnecting,
  cloning and session restore do not ask. While it is off, this switch is all
  the category shows.
- **OpenSSH client** — which installed client opens SSH panes. **Automatic**
  (the default) takes the first one found: on Windows the built-in Windows
  OpenSSH, then Git for Windows's, then `ssh` on your `PATH`; on macOS the
  system `ssh` first. Every client found is listed with its version, and **A
  path…** takes any other `ssh` executable. The chosen client's agent, keys and
  config are the ones in play — on Windows the two clients do not share them —
  and the line under the row names the client in use and the `ssh_config` file
  it reads.
- **Keep idle connections alive** — how often a keep-alive crosses each idle
  connection: 0 to 120 seconds in steps of 15, default every 30. It keeps a NAT
  or a firewall from dropping a quiet connection without a word, and notices a
  dead one within a few probes instead of on your next keystroke. It reaches the
  client as `ServerAliveInterval`, ahead of your own ssh config — the one option
  TermHQ adds on its own. At 0 (**off**) it adds nothing and leaves your config
  in charge.

Passwords, passphrases and host-key questions are the client's own, answered in
the pane; TermHQ stores none of them. Saved profiles live in `ssh-profiles.json`
beside `config.json`, with no secrets in them.

### Remote

Settings for [remote workspaces](/docs/remote-workspaces/), a preview, on two
tabs: **Share this computer** and **Connect to others**. Settings search finds
rows on either one.

On **Share this computer**, the cards go by what you came to do. Under
**Sharing**:

- **Let other computers connect (Preview)** — default off. On starts a sharing
  process with no window that computers you pair can connect to. They open this
  computer's workspaces in windows of their own, and the terminals, git and
  files in them run here, as your user.
- **This computer's name** — what other computers call this one in their
  workspace picker. Empty uses the computer's own name.

Under **Keep it reachable**, two tiles, each a switch as a whole:

- **Start at sign-in** — default off, on Windows and macOS. Starts sharing when
  you sign in, before any TermHQ window opens.
- **Keep awake while sharing** — default on. The display may still turn off.

Under **Bring a computer in**, which stays dimmed while sharing is off:

- **Reach this computer at** — this computer's addresses, each a chip you
  press to copy; a port that isn't the default is a chip of its own, since the
  other computer types it too. On Windows, **Can't connect?** opens a note on
  the firewall.
- **Pair a computer** — opens a sheet with this computer's address and a
  one-time code, good for 5 minutes, for the other computer to type under
  **Add a computer**. Once the code is used, the sheet names the computer that
  paired.

Below those cards:

- **Sharing port** *(advanced)* — the port sharing listens on, from 1024 to
  65535. Empty uses 47120.
- **Paired computers** — the computers allowed to connect. One with a window
  open here shows **Connected**, since when, from where and which workspaces;
  the others say when they last connected. Each row's menu has **Disconnect**
  while it has a window open here, which closes those windows and keeps the
  pairing, **Copy fingerprint**, and **Remove…**, which asks first and forgets
  it.

On **Connect to others**:

- **Computers you connect to** — the computers whose workspaces this one
  opens. A row opens into its details: address, port, system, when it paired,
  fingerprint and the name it shares as, with a copy button beside the address
  and the fingerprint. <kbd>F2</kbd> or the pencil (**Rename on this
  computer**) gives it a name of your own, and **Remove…** asks first, then
  forgets it.
- **Add a computer** — pairs with another computer, by its name or address,
  its port when it isn't the default, and the code it shows.

Paired computers and this computer's certificate are kept in their own files
beside `config.json`, never in it.

In a server workspace, Settings changes the settings of the computer you are
sitting at, except those about what is on the other computer or runs there.
Those are the other computer's own, saved on it, and each of their rows says so.
[Whose settings apply](/docs/remote-workspaces/#whose-settings-apply) lists them.
When the other computer runs a TermHQ too old for one, its row is grayed out,
and the page says why, with an **Update…** button.

### Editor

Settings for [editor panes](/docs/editor/) and
[language servers](/docs/language-servers/).

- **Word wrap** — soft-wrap long lines instead of scrolling sideways. Default
  off.
- **Minimap** — Monaco's overview column. Default off: grid panes are narrow,
  and the minimap spends width the code wants.
- **Font size follows the terminal** — default on, so one knob rules both. Turn
  it off and an **Editor font size** slider, 8 to 32 px, appears beside it.
  Per-pane zoom stacks on top of whichever is in effect.
- **Format on save** — ask your language server to format the document every
  time you save. Default off, because a save that silently reformats a whole
  file is a diff nobody asked for. Formatting by hand works regardless.
- **Recover unsaved changes after a crash** — default on. Mirrors unsaved text
  so a crash, force-quit or power cut does not take it. Turning it off deletes
  everything it had mirrored.
- **Files panel shows the repo while editing** — default on: with an editor
  focused, the Files panel roots at the file's repository and reveals the file
  in the tree. Off gives you the file's own folder instead. Terminals are
  unaffected either way.
- **Editing shortcuts stay in the editor** — default on: app chords that Monaco
  also binds fall through to the editor while one is focused. See
  [Keyboard shortcuts](/docs/keyboard-shortcuts/#when-an-editor-pane-has-focus).
  Expand **Editor shortcut reference** for a read-only list of the keys an
  editor pane answers to, grouped under **Find**, **Multi-cursor**, **Lines**,
  **Navigate**, **Tabs**, **Format**, **Markdown**, and **Undo, save & close**.
- **Language intelligence** — the master switch for
  [language servers](/docs/language-servers/). Expand **Language server setup** to
  add or enable a server, edit its command and arguments, watch live status,
  restart it, or read its log. Default on — but TermHQ ships no servers, so
  nothing runs until you install one. **Arguments**, **Languages** and **Root
  markers** keep spaces and commas while you type; press <kbd>Enter</kbd> or
  move to another field to apply the entry. See
  [Adding your own server](/docs/language-servers/#adding-your-own) for the field
  formats.

### Agents

The first cards cover terminal icons, the agents sidebar, reopening agents
after a restart, agent launchers and Open in IDE:

- **Show active agent icons** — default on. Recognized running local agents
  show their product mark in terminal headers, Stash, Waiting and Undo Close,
  including agents started by typing their command. The mark clears after
  exit. Off removes the marks; the agents sidebar and **Reopen agents** can
  still look for agents in this window's terminals.
  See [Recognizing a running agent](/docs/agents/#recognizing-a-running-agent)
  for supported destinations and limits.
- **Working icon speed** — in the same **Terminal icons** card: how fast the
  reflection moves up a working agent's pane icon, from **Off**, a steady
  glow, to 200%. Default 100%.
- **Done glow brightness** — the glow behind a finished agent's pane icon, 0
  to 100%, default 100%. 0 turns the glow off.
- **Warning and error glows** — default off. On, a pane's icon glows when its
  agent is blocked or has failed. The agents sidebar always shows these.
- **Agents sidebar** — default on. Off takes away
  [the agents sidebar](/docs/agents/#the-agents-sidebar): its button in the
  title bar, the sidebar itself, the agent status on pane icons and its two
  commands, which are refused. If it was off while it was a preview, the
  update turns it on once; turned off after that, it stays off. While it is
  on, the card shows five more rows. **Show the agents sidebar** opens or closes it, as the
  title bar's button does. Like the Files and Git sidebar it is part of a
  window's arrangement, so it is saved as the default for new windows and
  leaves other open windows alone. **Agents sidebar extra width** widens it;
  you can also drag its inner edge, and double-click the edge to reset it.
  **Turn the agents icon while agents work** (default on) turns the title
  bar's agents button while any agent is working; off, it stays still.
  **Show the count on the agents icon** (default on) puts the number of
  agents that want you on that button; off takes the number away, and the
  button's tooltip still says how many.
  **Antigravity CLI status hooks** has **Add**, which writes a TermHQ entry
  into Antigravity CLI's `~/.gemini/config/hooks.json`, beside any hooks of
  your own, so `agy` reports working, blocked, done and error to the sidebar;
  **Remove** takes it out again. It is not offered in a
  [server workspace](/docs/remote-workspaces/).
- **Agent usage tracking (preview)** — default off, in the same card. Reads
  token counts from Claude Code, Codex, Gemini CLI and Grok Build logs on this
  computer, and Codex's rate limits, with no network calls and no credentials,
  for the **Usage** popup in the agents sidebar. **Turn on usage tracking** in
  the popup turns this on too. While it is on, two more rows appear:
  - **Plan limits in the usage popup** — default off. When the popup opens,
    TermHQ runs each agent's own usage command (Claude Code, Antigravity, Codex
    and Grok) and reads the quota GitHub Copilot's CLI saved. Each program
    signs in as it always does and contacts its own service; TermHQ reads no
    token and stores no reading. **Turn on plan limits** in the popup does the
    same.
  - **Show plan limits as** — **Used** (the default) or **Left**: which side of
    each limit the popup's meters show. The popup's **Used** / **Left** switch
    is the same setting.

  The popup's **Compact** / **Detailed** switch is saved too, as
  `usageCompact` in `config.json`; it has no row here, and **Detailed** is the
  default.
- **Usage in the status bar** — default on. A **Usage** item at the left of the
  status bar, after Worktrees, opens the usage popup above the bar. Off removes
  the item; the agents sidebar's **Usage** button stays.
- **Keep awake while an agent works** — in the **Sleep** card, default on. The
  computer doesn't go to sleep on its own until every agent has finished or is
  waiting for you. The display still turns off, and closing the lid still puts a
  laptop to sleep. See
  [Long jobs survive you leaving](/docs/agents/#long-jobs-survive-you-leaving).
- **Reopen agents** — in the **After a restart** card: what the next launch
  does with the agents a restart of the computer or an update ended. **Ask**
  (the default) lists them first, **Always** starts each again in the terminal
  it ran in, **Never** does neither. See
  [Agents after a restart](/docs/agents/#agents-after-a-restart).
- **Continue Claude Code's conversations** — in the same card. **Add** puts three
  hooks in Claude Code's `settings.json`, beside your own, so it comes back in
  the conversation it had; **Remove** takes them out. It is not offered in a
  [server workspace](/docs/remote-workspaces/).
- **Pictures sent to agents** — shown when there are any: how many pictures were
  pasted from another computer or sent from a phone, and the room they take.
  **Clear** removes them; otherwise each goes after a week.
- **Agent launchers** — the list behind every pane header's ✳ button and every
  “Open in &lt;shell&gt;” agent flyout. Each row shows the digit it answers to
  after <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>, the mark the menu shows for
  it, its name, whether its command was *found*, is *not on PATH* or is *not
  verified*, and the command itself, typed into the pane's shell as written —
  flags welcome (`claude --dangerously-skip-permissions`). Ships with Claude
  Code, Codex, OpenCode, Antigravity, Grok Build, Gemini CLI, GitHub Copilot
  CLI, Cursor CLI, Muse Code, Hermes Agent and OpenClaw, and an install that
  predates one of those picks it up once. The list holds the agents TermHQ
  found and the ones you added; a built-in one it did not find waits, folded,
  under **Built-in agents not detected**, and joins the list once it is
  installed. One you remove stays removed until you bring it back from
  **Restore removed agents**. The refresh button beside **Add agent** looks for
  installed agents again, including one installed while TermHQ is open. **Add
  agent** adds a row with the cursor in its name.
  Reorder by the grip — drag it, or focus it and use the arrow keys,
  <kbd>Home</kbd> and <kbd>End</kbd> — or with the up and down buttons, and
  removing one asks **Remove?** first. **The order is both the menu's order and
  the digits**; an entry whose program is not on `PATH` is left out of the menu,
  and the next one takes its number.
- **Open in IDE** — in a card of its own: the editor **Open in IDE** uses, from
  a pane header's right-click menu or anywhere else it is offered. The list holds the supported
  editors installed on this machine, each with its mark. **Automatic**, the
  default, takes the first one found; an editor you pick stays picked, and if
  it goes missing, Open in IDE is unavailable rather than opening another. The
  last choice, **Use IDE command…**, shows an **IDE command** field and runs
  what you type there — default `code`, flags allowed. That command stays saved
  while you try other choices, and a setup from before this list starts on it,
  so it keeps working. The refresh button in the card looks again, for an
  editor installed since. With none found, Automatic says so, and Open in IDE
  is unavailable until you install one and recheck, or pick **Use IDE
  command…**. On macOS, command detection uses your login-shell path even when
  TermHQ opens from Finder or the Dock; see
  [Running coding agents](/docs/agents/#command-detection-on-macos).

The **Idle agents** card holds the rest:

- **Agent idle badge** — badge a pane that was busy while out of sight and has
  since gone quiet. Only a pane out of sight counts: one behind another pane's
  maximize, or on the closed stash shelf. Default on.
- **Quiet seconds before badge** — how long a busy pane must stay silent before
  it is marked for attention: 5 to 60 seconds, default 10; applies to both
  badges and waiting notices. Shown while **Agent idle badge** is on. Raise it
  for agents that pause to think; silence is not confirmation that a job
  succeeded.
- **Show waiting panes in the status bar** — default on. While the window is
  focused, an agent or command that goes quiet while out of sight appears in
  the waiting list. While the window is in the background, it sends
  a native OS notification as well, and the entry is still there when you come
  back. Off disables both, without changing **Agent idle badge**.
- **Always show it, even when nothing is waiting** — default off. Appears while
  waiting notifications are enabled. On keeps a muted **0 waiting** item in the
  bar when the list is empty; off hides it until a pane needs your attention.
- **Taskbar / Dock attention badge** — default on. A badge on the taskbar button
  or the Dock icon, with one flash, when an agent needs an answer while you are
  in another app. It clears when you come back.
- **Notification color** — the color every attention surface draws from.
  Defaults to the active theme's accent; a preset (amber, white, red, green,
  blue) or **Custom…** pins it across all themes.

The waiting list shows panes newest first, each with the time it has been
*waiting since* — when it went quiet — marked as stashed when it is on the
stash shelf. Select one to return to the pane, or dismiss a notice with its
**×** (or all of them with **Dismiss all**) without interrupting its work.
Notices have no auto-dismiss timer. Leaving a maximize clears the notices for
the grid, and opening the stash shelf clears the stashed ones. Fresh terminals do not raise waiting notices
just for startup output. See
[When a pane needs your attention](/docs/agents/#when-a-pane-needs-your-attention)
for the full behavior.

The first row on the page, **What agents may do in TermHQ**, opens the MCP
category below.

### MCP

What agents and scripts may do in TermHQ, through the `termhq` command in every
terminal and its MCP server. See
[Letting agents use TermHQ](/docs/agent-tools/) for the whole picture.

- **Let agents use TermHQ** — default on. The master switch, at the top of
  the page beside one sentence that says where things stand: which agents
  TermHQ is added to, how many tools run on their own, ask first or are off,
  and when the last request came. Off, it reads *Agents can't use TermHQ.
  Every request is refused.*, and the tools below can't be changed until it is
  back on.
- **Connect agents** — a tile each for Claude Code, Codex and Antigravity, with its mark
  and its state: **Not installed**, **Not added**, **Waiting for its first
  call** once TermHQ is added, and **Connected** only once that agent has
  actually called TermHQ.
  - **Add** runs the agent's own command, shown on the tile in one line (hover
    it for all of it), so its sessions started after that have TermHQ's tools
    in all your projects. For Codex it also writes a longer tool timeout and
    the pane's TermHQ variables into TermHQ's entry. **Remove** undoes it.
  - **Other agents** — **Show configuration** shows the setup for any other
    agent that speaks MCP, as **JSON** or as a **Command** line, with **Copy**.
- **Tools for agents:**
  - **Preset** sets every tool at once: **Defaults**, **Ask before anything
    changes** or **Read only**. It reads **Custom** once you change a tool
    yourself.
  - The tools sit in five groups that fold, by what they do: Reading; Showing
    you things; Talking to other agents; Typing, starting and closing panes;
    and Workspaces. Each group has one setting for all its tools; a group whose
    tools are set differently reads **Mixed** and opens by itself.
  - Every tool's setting is a chip, tinted by its state, whose menu offers
    **Allowed** (runs without asking you), **Ask first** (a card in TermHQ
    asks you each time) or **Off** (refused, and hidden from agents).
  - By default the first three groups are allowed, and the last two ask first.
- **Recent activity** — requests from agents and scripts, live while the page
  is open, newest first: the time, the agent's mark and which pane asked, what
  it asked for, and how it went (ran, you allowed it, denied, no answer, or
  refused and why). **All**, **Asked you** and **Refused** filter it, each
  with today's count, and once agents have asked, a chip per agent narrows it
  to one; a filter reads the whole day rather than the last 20. **Activity
  log** names the file that keeps the full record, and **Open** beside it opens
  it in an editor tab.

The tools' settings are kept in `config.json` as `agentAccess` and
`agentTools`, read fresh on every request.

### Git

The [Source Control](/docs/source-control/) panel can review and stage changes,
commit, browse history, manage branches, sync, resolve conflicts, use stashes,
and create worktrees. These settings tune its defaults:

- **Worktree roots** — folders containing repositories or worktrees that you
  want in the global [Worktrees](/docs/worktrees/) view. Type a path or use
  **Choose folder…**. With no roots set, nothing is scanned and the status-bar
  item stays hidden; the Worktrees shortcut then asks which folders to track
  and saves the ones you choose here. Removing a root only stops tracking it;
  nothing on disk changes.
- **Not scanned** — checkouts the scan leaves out, listed under the roots. The
  Worktrees warning's **Stop scanning these** adds them; **Scan again** on a
  row puts one back.
- **Copy local files into a new worktree** — default on. A new worktree is given
  the `.env` files Git ignores, or the ignored files a `.worktreeinclude` file in
  the repository lists. See
  [A worktree that starts ready](/docs/worktrees/#a-worktree-that-starts-ready).

- **Branch order** — how the branch picker sorts: most recently committed
  first, or alphabetical.
- **Pull style** — what pull does when your branch and its upstream have both
  moved: fast-forward only (the default — it stops and says so rather than
  surprising you), rebase, or merge.
- **Auto-fetch** — a quiet background fetch so ahead/behind counts stay
  honest: off by default, or every 5 to 60 minutes in 5-minute steps. Failures
  are silent on purpose; a fetch that fails on a plane should not raise a
  banner.
- **Prune on fetch** — drop remote-tracking branches whose upstream is gone.
  Default on.
- **Refresh every** — how often the panel re-reads status, 1 to 30 seconds,
  default 3; a very large repository may prefer a longer interval.
- **Conflict count on the Source Control tab** — a badge on the tab itself, so a merge an
  agent started in a background pane is visible while you are looking at
  Files.
- **Counts beside the branch in the status bar** — default on: changed files,
  commits to push and commits to pull, after the branch name when it slides out
  of the Source Control icon. Off leaves the branch alone; its tooltip still
  gives the counts.
- **Always show the branch name in the status bar** — default off. On, the name
  stays in view beside the icon and only its counts slide out.
- **Diff layout** — unified (stacked) or side by side; the same toggle lives
  in the diff window's header, and under **Appearance** as **Git diff view**.
- **Fold unchanged lines in a diff** — default off. On, a diff opens with the
  lines that did not change folded away, leaving each change and a few lines
  around it. The diff's header has the same toggle for the one you are reading.
- **Committer pictures in History** — default on. A picture beside each commit
  in History: a GitHub noreply address names its account, anything else asks
  Gravatar by email digest, cached after the first fetch. Off shows initials
  and sends nothing.

### Voice

- **Voice dictation** — show the mic button and honor the dictation chord.
  Default on — but the button only exists once a speech model is installed,
  so a fresh install shows no voice controls at all until you download one.
- **Pop-out dictation (Preview)** — default off. Adds **Pop out dictation** to
  the mic button's right-click menu: a small bar that stays on top and types
  what you say into other applications. Requires Voice dictation and a speech
  model. See [Dictation](/docs/dictation/#into-other-applications-preview).
- **Microphone** — which input to record from; **System default** unless you
  pick one, and the system default takes over if the chosen one is unplugged.
- **Dictation language** — English by default, fifteen more (Arabic, Chinese,
  Dutch, French, German, Hindi, Italian, Japanese, Korean, Polish, Portuguese,
  Russian, Spanish, Turkish and Ukrainian), or **Auto-detect**, which lets a
  multilingual model identify the language per recording. English-only models
  transcribe English regardless, and the panel warns you when your model doesn't
  cover the language you pick.
- **Test microphone** — record a few seconds and play them back through the
  exact capture path dictation uses, with a verdict on the level — so "is my
  mic working?" gets answered before any words are spent on it.
- **Speech model** — the models as one list, each row saying what its model is
  good for, with its size and language coverage. **All**, **ONNX** and
  **Whisper** narrow the list to one kind. **Download** fills that row
  with how much is done and the time left; <kbd>Esc</kbd> or the row's × cancels
  it, and a finished download becomes the model dictation runs. Click a
  downloaded model to use it, or move with the arrows and press
  <kbd>Enter</kbd>, which also downloads a model that isn't here yet; a click
  on such a row does nothing, so a stray click never starts a download.
  Deleting a model asks in its row, saying how much space it frees. The first
  ONNX model also downloads the engine they share, which **Remove** under the list
  deletes. **Import Whisper (.bin)…** and **Import ONNX folder…** bring in a model
  of your own. Every downloaded model records where it came
  from and when, and the panel links its sources so you can verify them
  yourself. See
  [Choosing a speech model](/docs/dictation/#choosing-a-speech-model).
- **Hold to talk** — default off. Hold the key below in a terminal for a moment
  to start dictating; let go to transcribe. A character key types on the press;
  holding it takes the character back when recording starts. Off by default
  because on Space it takes the hold away from
  the programs in the terminal, Claude Code's own hold-to-dictate included.
- **Hold key** — Space by default. Click it and press any single key, a
  modifier such as Right Ctrl included; <kbd>Esc</kbd> keeps the current one.
  On a key of its own, Claude Code's hold-to-dictate keeps working alongside.
  See [Dictation](/docs/dictation/).

### Files

- **Show hidden files (dotfiles, OS-hidden)** — default **on**; `ls -a` is the
  terminal user's default worldview, so hiding is the opt-in.
- **Open with…** — the right-click "open with" list. Each entry is a name plus
  a command, run either as an **app**, detached (Notepad on Windows, TextEdit on
  macOS), or in a new **terminal** pane opened in the file's directory (vim,
  nano). **Add opener**
  adds one; reorder and remove them the way you do favorites.

  A folder's menu starts with **New file…** and **New folder…**, which create
  inside that folder, and every file and folder menu ends with **Rename…** and
  **Delete…** (<kbd>F2</kbd> and <kbd>Delete</kbd> on a focused row do the
  same). Rename edits the name in place with the name preselected and the
  extension kept; Delete asks first and moves the item to the Recycle Bin or
  Trash, never deleting outright. The panel's root and the folders above it
  offer neither. **Cut**, **Copy** and **Paste** are for the file itself, to and
  from [File Explorer or Finder](/docs/editor/#files-to-and-from-the-desktop).
  Two more entries appear on their own rather than from
  this list: **Open in IDE**,
  and **Open in Obsidian** for a folder that is actually a vault on a machine
  that actually has Obsidian. A folder counts as a vault once it contains the
  `.obsidian` directory Obsidian writes the first time it opens one. It opens
  through Obsidian's own URL scheme rather than its executable, so a vault
  already open is brought to the front instead of opened twice.
- **Terminal openers run in** — which shell those terminal openers get. Until you
  pick one they stay hidden entirely, because vim in PowerShell helps nobody.

Whether the sidebar shows, and its side and width, are under **General**.
Files and Git share one header under their tabs. It is one line, the folder:
a folder button to choose another, the path, and the pin at its end. The path
has no box until you click it to type. Click a parent folder to browse there,
or the current one to type a path, which <kbd>Enter</kbd> checks and opens and
<kbd>Esc</kbd> puts back; a right-click on any folder in it, or on the empty
space after it, offers that folder's actions, **Copy path** among them. A
folder's row in the tree has **Copy path** in its right-click menu too. A
deep path folds its middle folders into a `…` button whose menu lists them.

The pin's tooltip says what the sidebar is following: the focused pane, by
name, or **Browsing folders** once you have gone elsewhere, when a **Follow**
button appears beside the pin to return to the focused pane's folder. The pin
holds both tabs: Files stays on its folder and Git on that folder's
repository. It is drawn in outline while the sidebar follows and filled once
pinned, and its tooltip reads **Pinned** until you click it again.

On the Files tab, one toolbar sits above the tree: a button carrying
Obsidian's mark that opens the vault, first and only when the folder is an
Obsidian vault on a machine that has Obsidian; **New file** and **New folder**
(a name row appears in the tree; Enter creates, Escape cancels, and a new file
opens straight into the editor); **Find files by name** (the same search
<kbd>Ctrl</kbd>+<kbd>F</kbd> runs after you click in the panel); **Collapse
all**; and **Refresh** (the icon turns once and the button stays disabled until
the re-read has finished). With no terminal to follow, the panel says **No
folder open** and offers **Open folder…**.

### Shortcuts

Every action, rebindable, grouped under six headings: **Open panes**, **Source
Control**, **Terminals**, **Focus & layout**, **Arrange without the mode** and
**App**. Only your overrides are stored — see
[Keyboard shortcuts](/docs/keyboard-shortcuts/). Once any differ from the
defaults, **Reset all shortcuts** puts them all back, after asking.

- **Show shortcuts on screen** — default off. Shows each chord you press along
  with what the app did with it, for demos, screen recordings, and working out
  why a chord seems to do nothing.

### About

The last category: what this copy of TermHQ is, and its updates.

- The version you are running, with the system it runs on: the operating
  system, the webview's version and the terminal engine. **Copy details**
  copies them as one line for a bug report.
- **Updates** — the update status in one line: up to date and when it last
  checked, a version waiting, a check or a download under way, or what went
  wrong and the one thing to do. **Update and restart** appears while a version
  is waiting, with its changes listed under it, grouped as Added, Changed and
  Fixed, when its release notes carry them, or a link to the
  [changelog](/changelog/) when they do not. **Check now** checks on demand,
  including when automatic checks are off. Installation requires your click
  and stops running commands and agents. See
  [Updating](/docs/installation/#updating).
- **Check for updates automatically** — on by default. Checks shortly after
  launch and every six hours while the app runs. Only the check is automatic.
- **What's new** — the changes in the version you are running, grouped, when
  it arrived through the updater with notes that list them; otherwise the
  changelog on termhq.dev.
- **Documentation** — opens these docs.
- **Report a problem** — opens a new issue on GitHub with the version and
  system details filled in. Nothing is sent until you submit it there.

In a [server workspace](/docs/remote-workspaces/) window, About shows both
computers' versions and offers to
[update the other one](/docs/remote-workspaces/#updating-the-other-computer)
when it is older. This computer's own updates install from its own windows.
