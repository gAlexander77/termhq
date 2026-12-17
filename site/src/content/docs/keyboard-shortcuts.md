---
title: "Keyboard shortcuts"
metaTitle: "TermHQ keyboard shortcuts and rebinding"
weight: 80
description: "Every default shortcut in TermHQ, how to rebind them, and how conflicts with terminal programs are resolved."
---

On macOS, <kbd>⌘</kbd> replaces <kbd>Ctrl</kbd> in every shortcut below — with one
deliberate exception, dictation, which is <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Space</kbd>
on both. On macOS <kbd>Ctrl</kbd> belongs to the shell: <kbd>Ctrl</kbd>+<kbd>F</kbd>
and <kbd>Ctrl</kbd>+<kbd>B</kbd> are readline's forward-char and backward-char, so
binding them app-side would swallow keys the terminal is supposed to receive.

Most of the app-level chords are three keys rather than two. That is not padding:
the single-<kbd>Ctrl</kbd> versions nearly all belong to the shell —
<kbd>Ctrl</kbd>+<kbd>C</kbd> is the interrupt, <kbd>Ctrl</kbd>+<kbd>D</kbd> is EOF,
<kbd>Ctrl</kbd>+<kbd>S</kbd> freezes output, <kbd>Ctrl</kbd>+<kbd>L</kbd> clears the
screen — and no <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+letter is a distinct control code.

## Terminals and panes

| Action | Shortcut |
|---|---|
| New terminal (default shell) | <kbd>Ctrl</kbd>+<kbd>J</kbd> |
| Duplicate focused pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>J</kbd> |
| New browser pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> |
| New editor pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> |
| Connect via SSH | *unassigned by default* |
| Delete focused terminal | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>D</kbd> |
| Restore last closed terminal | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> |
| Show recently closed panes | *unassigned by default* |
| Rename the focused pane | *unassigned by default* |
| Move the focused pane to another workspace | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd> |
| Find (terminal or files) | <kbd>Ctrl</kbd>+<kbd>F</kbd> |

<kbd>Ctrl</kbd>+<kbd>J</kbd> and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>J</kbd> pair
on purpose: <kbd>J</kbd> opens a terminal, <kbd>Shift</kbd>+<kbd>J</kbd> opens one
like this one. <kbd>B</kbd> is for browser and <kbd>E</kbd> for editor, with
<kbd>Shift</kbd> keeping them separate from other actions. On Windows, for
example, plain <kbd>Ctrl</kbd>+<kbd>B</kbd> toggles the sidebar, but Vim also
uses it to page backward in normal mode.

**Connect via SSH** opens the SSH picker once SSH is turned on in **Settings →
SSH → SSH connections** — see [SSH connections](/docs/ssh/). **Show recently
closed panes** opens the status bar's list of panes still inside their undo
window, with the keyboard on its first row. **Rename the focused pane** opens the
pane's name for editing; an empty name brings back the automatic one. **Move
the focused pane to another workspace** opens the destination picker for a
terminal or editor. Choose an open or saved workspace, or type a new name to
create one. See [Moving a pane](/docs/workspaces/#moving-a-pane-to-another-workspace).
**Find**
follows where you are: over a terminal it opens that pane's find bar, and when
you were last in the Files panel it searches file and folder names.

On macOS, <kbd>⌘</kbd>+<kbd>W</kbd> closes what it points at: the tab in a
focused editor, otherwise the focused pane — through the same close as **Delete
focused terminal**, so a closed terminal can still come back with Undo close.
Only when no pane is left on the grid does it close the window.

## Layout

| Action | Shortcut |
|---|---|
| Focus pane left / right | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd> |
| Focus pane up / down | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>↑</kbd> / <kbd>↓</kbd> |
| Jump to the newest waiting pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> |
| Focus the previous pane | *unassigned by default* |
| Focus next / preceding pane in layout | *unassigned by default* |
| Arrange panes | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> |
| Swap pane left / right / up / down | *unassigned by default* |
| Push pane left / right / up / down | *unassigned by default* |
| Maximize focused pane (toggle) | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> |
| Switch between Grid and Columns | *unassigned by default* |
| Reset pane sizes | *unassigned by default* |
| Stash focused pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> |
| Show/hide the stash shelf | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>O</kbd> |
| Restore all stashed panes | *unassigned by default* |
| Close all stashed panes | *unassigned by default* |
| Ultra focus mode (toggle) | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd> |

Focus movement is geometric — it steps to the nearest pane in that direction,
preferring one that shares an edge, so focus follows what your eye sees rather
than the order panes were opened. In Columns layout only left and right apply.

While a pane is maximized, the focus shortcuts step the maximize instead: the
next pane in that direction fills the grid, and a small map of the grid in the
middle of it shows where you are, fading a moment after your last step. With no
pane that way, the map still shows, its highlighted cell nudging toward that
edge. **Focus the previous pane** steps back the same way. **Settings →
Appearance → Move between panes in fullscreen** (on by default) turns the
stepping off; then these shortcuts do nothing while a pane is maximized, and
the key goes on to the pane.

**Jump to the newest waiting pane** goes to the pane that most recently went
quiet while you were looking elsewhere — the first entry in the status bar's
waiting list — bringing it back from the shelf, or out from behind a maximized
pane, if it has to. See
[When a pane needs your attention](/docs/agents/#when-a-pane-needs-your-attention).
**Focus the previous pane** is the way back after a jump: it returns to the pane
that had focus before this one. **Focus next pane in layout** and **Focus
preceding pane in layout** visit the panes on the grid in reading order, left to
right and row by row, wrapping at either end; while a pane is maximized they
step the maximize, as the focus shortcuts do.

**Arrange panes** arranges the focused pane from the keyboard until you save;
its keys are under [In arrange mode](#in-arrange-mode). **Push pane** does what
an arrow does there, without the mode. **Swap pane** trades places with the
nearest pane that way, or moves into a free cell there first.

**Maximize focused pane** fills the grid with one pane, and the same chord
restores the grid; a double-click on a pane's header does the same. While a
pane is maximized, the grid behind it holds still: the **Swap pane** and **Push
pane** actions, **Switch between Grid and Columns** and **Reset pane sizes**
refuse until you restore it, and the command palette says why. **Arrange
panes** still works: it shows the grid while you arrange and maximizes the pane
again when you save. **Switch
between Grid and Columns** flips the layout and keeps the panes in the order you
read them, **Reset pane sizes** puts every dragged row and column back to an even
share, and **Restore all stashed panes** and **Close all stashed panes** act on
the whole shelf — restoring asks first when it would leave every pane very small,
and closing always asks, listing what Undo close can bring back and what closes
for good.

## Navigation

| Action | Shortcut |
|---|---|
| Command palette | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> |
| Settings (focus search) | <kbd>Ctrl</kbd>+<kbd>P</kbd> |
| Workspaces | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>W</kbd>, or <kbd>Ctrl</kbd>+<kbd>W</kbd> in a terminal (Windows and Linux) |
| Toggle sidebar | <kbd>Ctrl</kbd>+<kbd>B</kbd> |
| Files: Open the Files panel | *unassigned by default* |
| Agents: Toggle the agents sidebar | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> |
| Agents: Go to the next agent | *unassigned by default* |
| Agents: Show agent usage | *unassigned by default* |
| Worktrees | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> |
| Run an agent by number | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd>, then <kbd>1</kbd>…<kbd>9</kbd>/<kbd>0</kbd> |
| Open a favorite by number | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd>, then <kbd>1</kbd>…<kbd>9</kbd>/<kbd>0</kbd> |

The two sidebars share a letter: <kbd>Ctrl</kbd>+<kbd>B</kbd> is the Files and
Git sidebar, and <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> the agents sidebar,
as VS Code pairs its two. Windows treats <kbd>AltGr</kbd> as
<kbd>Ctrl</kbd>+<kbd>Alt</kbd>, so on a keyboard layout where
<kbd>AltGr</kbd>+<kbd>B</kbd> types a character, such as the brace on
Hungarian or Czech, that key still types it and leaves the sidebar alone.

On Windows and Linux, plain <kbd>Ctrl</kbd>+<kbd>W</kbd> also opens
**Workspaces** from a terminal or the welcome panel, while **Workspaces** keeps
its default chord and nothing else is bound to <kbd>Ctrl</kbd>+<kbd>W</kbd>.
That takes a key from your shell; see
[Five defaults that take a key from your shell](#five-defaults-that-take-a-key-from-your-shell)
for how to give it back. On macOS, <kbd>⌘</kbd>+<kbd>W</kbd> closes the pane
instead.

The split between the two <kbd>P</kbd> chords follows VS Code's:
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> is the palette of every action by
name, <kbd>Ctrl</kbd>+<kbd>P</kbd> is quick-open — here, Settings with the search
box already focused, so you type the setting you want and <kbd>Enter</kbd> takes
you to it, instead of hunting categories. Both toggle: the same chord again
closes what it opened.

The palette opens more than actions. Beside them it lists your open panes, your
favorites, your shells, the agents it found (**Run** and the agent's name), your
other workspaces, themes and every Settings page — and your saved and recent SSH
connections while SSH is on. With nothing typed they sit under headings, with
what you ran last first. Scopes under the search field narrow the list to one
kind of thing; see [In the command palette](#in-the-command-palette).

The two numbered pickers are deliberately two strokes rather than ten chords,
which keeps the digits free the rest of the time. While one is armed, a card
lists the numbered entries so the mapping is never guesswork; the agent card's
title names the terminal the command will be typed into.
Both the number row and numeric keypad work in the agent and favorite pickers,
including <kbd>0</kbd> for the tenth entry. <kbd>Esc</kbd> cancels, and any other
key cancels and then does what it normally does.

The global [Worktrees](/docs/worktrees/) view is also available from the command
palette and its status-bar item. With no folders tracked yet, its shortcut and
the palette's **Worktrees** open **Find your worktrees**, which asks which ones
to track — see [In the Worktrees view](#in-the-worktrees-view).

**Files: Open the Files panel** is the twin of **Git: Open the Git panel**: it
shows the sidebar if it is hidden and turns it to its Files tab, leaving the
keyboard where it was. It has no shortcut by default, since
<kbd>Ctrl</kbd>+<kbd>B</kbd> already shows and hides the sidebar; give it one
under the **App** heading in **Settings → Shortcuts**.

The Git actions have no default shortcut: Git: Open the Git panel, Git: Open
History, Git: View File History, Git: Commit, Git: Stage All Changes, Git:
Unstage All Changes, Git: Fetch, Git: Pull, Git: Push, Git: Switch Branch, Git:
Stash Changes and Git: Refresh. Run them from the command palette, or give the
ones you use a chord under the **Source Control** heading in **Settings →
Shortcuts**. See [Source Control](/docs/source-control/).

## In a pane

| Action | Key |
| --- | --- |
| Open a web link in a terminal's output, in your default browser | <kbd>Ctrl</kbd>+click |
| Open it in a browser pane beside the terminal instead | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+click |
| Open a file or folder link a program prints | <kbd>Ctrl</kbd>+click |
| Show that file in the file manager instead | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+click |
| Open a place a program prints, such as `src/app.ts:12`, in the editor at that line | <kbd>Ctrl</kbd>+click |
| Take a right-click, or a drag, from a program that reads the mouse | <kbd>Shift</kbd> (<kbd>Option</kbd> on macOS) |
| A terminal's find bar: older / newer match (it starts at the newest) | <kbd>Enter</kbd> / <kbd>Shift</kbd>+<kbd>Enter</kbd> |
| Find bar: match case, whole word, regular expression | <kbd>Alt</kbd>+<kbd>C</kbd>, <kbd>Alt</kbd>+<kbd>W</kbd>, <kbd>Alt</kbd>+<kbd>R</kbd> |
| Close the find bar | <kbd>Esc</kbd> |
| Maximize the pane, or restore the grid | Double-click its header |
| Rename the pane | Right-click its header, or <kbd>F2</kbd> with the keyboard on the header's buttons |

A plain click on a link only focuses the pane or starts a selection; hover one
and a hint says how to open it. On macOS the find bar's toggles are
<kbd>Option</kbd>+<kbd>C</kbd>, <kbd>W</kbd> and <kbd>R</kbd>. <kbd>Ctrl</kbd>+<kbd>F</kbd>
on a pane whose find bar is already open puts the keyboard back in it. The bar
opens with your last search selected, so typing replaces it. In a terminal on
the Ghostty engine the three toggles are unavailable: find there is plain text
in any letter case.

On a terminal, a right-click on the header opens the pane's menu instead —
Rename…, Copy path, Reveal in File Explorer (Finder on macOS), the header's
buttons by name, Move to workspace… when another workspace is open, Refresh, and
Close. An editor header also has a menu for Rename… and Move to workspace…, with
a tab's own actions first on a tab.
<kbd>F2</kbd> never renames from inside the terminal
itself, where it belongs to the program.

## In arrange mode

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> (**Arrange panes**) to
arrange the focused pane. Every cell of the grid carries a number, and each step
lands as soon as you press it.

| Action | Key |
| --- | --- |
| Swap with the pane that way, or grow into the free cell that way | <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> |
| Keep growing, then land in the next single cell | The same arrow again |
| Move the pane one cell as it is, or trade places with a group | <kbd>Shift</kbd>+arrow |
| Swap with, move to, or settle on a numbered position | Its number, or a click on the cell |
| Point at the other panes in turn | <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> |
| Swap with the pane pointed at, and save | <kbd>Enter</kbd> |
| Swap with it and keep arranging | <kbd>Space</kbd> |
| Point at the stash shelf, or back at the grid | <kbd>S</kbd> |
| Stop pointing at anything | <kbd>Backspace</kbd> or <kbd>Delete</kbd> |
| Arrange another pane | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+arrow |
| Undo a step / redo it | <kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or <kbd>Ctrl</kbd>+<kbd>Y</kbd> |
| Abort: put every pane, size and the focus back | <kbd>Ctrl</kbd>+<kbd>A</kbd> |
| Save and leave | <kbd>Esc</kbd>, <kbd>Enter</kbd>, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> again |

Numbers belong to the grid, counted left to right across each row, so in a 3×3
grid 5 is always the center. Past nine cells they have two digits, and you type
both. While the shelf is pointed at, the arrows step through its parked panes
and <kbd>Enter</kbd> trades the one pointed at for the pane you are arranging.

The mode holds the keyboard: a key it does not use does nothing, and holding a
key does not repeat it. Any other shortcut saves, leaves the mode and does its
usual job. <kbd>Ctrl</kbd>+<kbd>A</kbd> means abort only here; once the mode is
over it is the shell's again. The bar at the bottom shows what the keys do next,
and its **Save** button saves too. See
[Arranging from the keyboard](/docs/panes-and-layout/#arranging-from-the-keyboard).

## In the Files panel

With a row focused (click one, or <kbd>Tab</kbd> into the tree):

| Action | Key |
| --- | --- |
| Open a file, or expand / collapse a folder | <kbd>Enter</kbd> or <kbd>Space</kbd> |
| Walk the tree | <kbd>↑</kbd> <kbd>↓</kbd>, <kbd>Home</kbd> <kbd>End</kbd> |
| Expand a folder, or step into one that is open | <kbd>→</kbd> |
| Collapse a folder, or go to the parent folder's row | <kbd>←</kbd> |
| Jump to a name | Type its first letters |
| Go up a folder | <kbd>Backspace</kbd> |
| Open the row's menu | <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key |
| Rename | <kbd>F2</kbd> |
| Delete (asks first; moves to the Recycle Bin / Trash) | <kbd>Delete</kbd> |

Inside a row's menu, a shell row ("Open in PowerShell" and the like) opens its
agent flyout with <kbd>→</kbd>, a right-click or the chevron at its edge, and
<kbd>←</kbd> or <kbd>Esc</kbd> closes it.

## In the command palette

Open it with the **Command palette** button beside Settings, or
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>
(<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd> on macOS).

| Action | Key |
| --- | --- |
| Move through the list | <kbd>↑</kbd> <kbd>↓</kbd> |
| Run the highlighted row | <kbd>Enter</kbd>, or a click |
| Next / previous scope | <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> |
| Show or hide the details pane | <kbd>Ctrl</kbd>+<kbd>D</kbd> |
| Open the row's menu (Run, View details) | Right-click, <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key |
| Take back a scope you typed | <kbd>Backspace</kbd> in the empty field |
| Close | <kbd>Esc</kbd> |

The scopes — **All**, **Commands**, **Git**, **Panes**, **Themes** and
**Workspaces** — sit under the search field, each counting its matches once you
type. Start a search with a scope's name and a space — `git`, then a space —
and the name turns into a chip that picks that scope. **Panes** lists every open
pane by its name and place; running one brings it to the front — off the shelf,
or out from under a maximized pane — and focuses it.

The details pane opens beside the list and stays the way you left it. It shows
what the highlighted row does, its shortcut — *unassigned* for a command with
none, as its row says too — and why it cannot run right now; for a theme it
draws a small window in that theme's colors. The **details** button in the
footer does the same as the key, and the footer lists the palette's other keys.

## In the workspace picker

The search field has the keyboard as soon as the picker opens.

| Action | Key |
| --- | --- |
| Find a workspace by name or folder | Type |
| Move through the list | <kbd>↑</kbd> <kbd>↓</kbd> |
| Open the highlighted workspace, or create the one you named | <kbd>Enter</kbd> |
| Open it the other way: in this window, or in a new one | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> |
| Show the next or previous computer, with computers paired | <kbd>←</kbd> / <kbd>→</kbd>, or <kbd>Alt</kbd>+<kbd>←</kbd> / <kbd>→</kbd> while searching |
| Rename the highlighted workspace in place | <kbd>F2</kbd> |
| Delete it | <kbd>Del</kbd> |
| Close its window, when open | <kbd>Ctrl</kbd>+<kbd>W</kbd> |
| New workspace | <kbd>Ctrl</kbd>+<kbd>N</kbd> |
| Take back a delete, while its chip shows | <kbd>Ctrl</kbd>+<kbd>Z</kbd> |
| Clear the search, then close | <kbd>Esc</kbd> |

The footer lists these keys. In the search field, <kbd>Del</kbd> edits what you
typed until the caret reaches its end. With
[remote workspaces](/docs/remote-workspaces/) paired, the picker opens on this
computer, typing searches every computer, and <kbd>Alt</kbd> with an arrow
narrows a search to one; plain <kbd>←</kbd> and <kbd>→</kbd> keep editing what
you typed. A deleted workspace leaves the list at
once and waits under an **Undo** chip for the seconds set in **Settings →
General → Undo window**; closing the picker completes it. A workspace open in
another window asks first, and deleting the one this window shows turns the
picker into a warning, with **Cancel** holding the keyboard. At startup, when
TermHQ opens on the picker, <kbd>Esc</kbd> opens the most recent workspace. The
same keys work on a paired computer's workspaces. See
[Workspaces](/docs/workspaces/#the-picker) and
[Remote workspaces](/docs/remote-workspaces/#managing-the-other-computers-workspaces).

The close key is <kbd>⌘</kbd>+<kbd>W</kbd> on macOS. Closing this window
asks first by default; <kbd>Enter</kbd> or the close key again confirms,
and <kbd>Esc</kbd> cancels. <kbd>Tab</kbd> and <kbd>←</kbd>/<kbd>→</kbd>
stay between the answers. The footer changes its hints to match the action.
With **Keep shells running after close** on, closing a window keeps its
terminals running. See [Closing a workspace window](/docs/workspaces/#closing-a-workspace-window).

## In Move to workspace

Right-click a terminal or editor header and choose **Move to workspace…**.
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>
on macOS) opens the same picker for the focused pane. It is available even
when only one workspace is open. Choose an open or saved destination, or type
an unmatched name to create a workspace and move the pane into it.

| Action | Key |
| --- | --- |
| Find a destination or name a new workspace | Type |
| Select the next / previous destination | <kbd>↓</kbd> / <kbd>↑</kbd> |
| Select the first / last destination | <kbd>Home</kbd> / <kbd>End</kbd> |
| Step by a visible page of destinations | <kbd>Page Up</kbd> / <kbd>Page Down</kbd> |
| Move to the selected workspace, or create and move | <kbd>Enter</kbd> |
| Swap terminals with the selected workspace, when it is open here | <kbd>Shift</kbd>+<kbd>Enter</kbd> |
| Move between search and buttons | <kbd>Tab</kbd> / <kbd>Shift</kbd>+<kbd>Tab</kbd> |
| Cancel before the move starts | <kbd>Esc</kbd> |

The search field starts focused; typing from a button returns to search.
Focus stays inside the picker until it closes. While the move runs, repeated
keys do not start another move. See [Moving a pane](/docs/workspaces/#moving-a-pane-to-another-workspace).

<kbd>Shift</kbd>+<kbd>Enter</kbd>, or **Swap…** in the footer, works when the
pane you are moving is a running terminal and the selected workspace is open in
a window here with a running terminal of its own. The list then shows that
window's terminals: <kbd>↑</kbd> <kbd>↓</kbd> choose one, <kbd>Enter</kbd>
swaps the two, and <kbd>Esc</kbd> goes back to the workspaces. See
[Swapping terminals between windows](/docs/workspaces/#swapping-terminals-between-windows).

## In favorite folders setup

With no favorites saved, the star and the favorites shortcut open
**Add favorite folders**. Use the arrow keys to move between suggestions,
chosen folders and buttons. <kbd>Enter</kbd> does what the footer says:
choose, add, remove, save or close. A longer suggestion list has a filter;
typing goes there, and <kbd>Esc</kbd> clears it before closing the card.

<kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd> on macOS)
selects all the suggestions shown, or clears them if they are all selected.
It does not save: activate **Add favorites** to keep the chosen folders.
**Not now** closes without saving.

## In the Worktrees view

With the list holding the keyboard:

| Action | Key |
| --- | --- |
| Move through the list | <kbd>↑</kbd> <kbd>↓</kbd>, <kbd>Home</kbd> <kbd>End</kbd> |
| Open a terminal in the checkout, or fold / unfold a repository | <kbd>Enter</kbd> |
| Open the details pane, or unfold a folded repository | <kbd>→</kbd> |
| Close the details pane, or fold the repository | <kbd>←</kbd> |
| Open the row's menu | Right-click, <kbd>Shift</kbd>+<kbd>F10</kbd> or the menu key |
| Scan again | <kbd>Ctrl</kbd>+<kbd>R</kbd> |
| Close what is open, then the view | <kbd>Esc</kbd> |

<kbd>Enter</kbd> on a checkout goes to the terminal TermHQ already opened there,
if there is one. <kbd>Esc</kbd> works outward: the new-worktree form or a
confirmation, then the details pane, then the filter, then the view itself.
<kbd>Ctrl</kbd>+<kbd>R</kbd> presses the header's refresh button from anywhere
in the view, and the footer lists the keys.

With no folders tracked yet, the view opens as **Find your worktrees** instead.
It suggests your favorite folders that hold checkouts, each with a count, and
**Add a folder…** takes any other. Choose the ones to track, and **Track** saves
them as **Settings → Git → Worktree roots**, scans them and opens the full
list; **Not now** or <kbd>Esc</kbd> saves nothing. With nothing to suggest, the
card is one large **Choose a folder**.

The card works from the keyboard alone, and its footer shows the keys:

| Action | Key |
| --- | --- |
| Walk the folders, then on to the buttons | <kbd>↑</kbd> <kbd>↓</kbd> |
| Walk the buttons | <kbd>←</kbd> <kbd>→</kbd> |
| Jump down to the buttons, or back up | <kbd>Ctrl</kbd>+<kbd>↓</kbd>, <kbd>Ctrl</kbd>+<kbd>↑</kbd> |
| Check a folder | <kbd>Enter</kbd> or <kbd>Space</kbd> |
| Track the checked folders | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> |
| Not now | <kbd>Esc</kbd> |

On macOS, <kbd>⌘</kbd> replaces <kbd>Ctrl</kbd> in the jump and track chords.
With nothing to suggest, the keys start on **Choose a folder**. See
[Worktrees](/docs/worktrees/#reading-the-worktrees-view).

## In menus

Every menu takes the keyboard the same way: <kbd>↑</kbd> <kbd>↓</kbd>,
<kbd>Home</kbd> and <kbd>End</kbd> move between rows, <kbd>Enter</kbd> picks one,
<kbd>Esc</kbd> closes the menu, and a letter jumps to the next row that starts
with it — press it again for the one after.

## Zoom

| Action | Shortcut |
|---|---|
| Zoom pane in / out | <kbd>Ctrl</kbd>+<kbd>=</kbd> / <kbd>Ctrl</kbd>+<kbd>-</kbd> |
| Reset pane zoom | <kbd>Ctrl</kbd>+<kbd>0</kbd> |
| Zoom the pane under the pointer | <kbd>Ctrl</kbd>+wheel, or a trackpad pinch |

This is text size in one pane, not that pane's share of the grid — for the
latter, see Maximize above. After each step a terminal pane shows its new size
for a moment, with the chord that resets it: *15 px · Ctrl+0 resets*. **Settings
→ Terminal → Zoom controls** turns the wheel and the pinch off; the keys keep
working.

## Editing

| Action | Shortcut |
|---|---|
| Copy selection | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> |
| Copy | <kbd>Ctrl</kbd>+<kbd>C</kbd> *(with a selection)* |
| Interrupt | <kbd>Ctrl</kbd>+<kbd>C</kbd> *(with no selection)* |
| Paste | <kbd>Ctrl</kbd>+<kbd>V</kbd>, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>, or <kbd>Shift</kbd>+<kbd>Insert</kbd> |

On macOS, <kbd>⌘</kbd>+<kbd>V</kbd> pastes and <kbd>Ctrl</kbd>+<kbd>V</kbd> goes to
the program in the terminal: visual block in Vim, or an image into Claude Code.
<kbd>Option</kbd>+<kbd>←</kbd> and <kbd>Option</kbd>+<kbd>→</kbd> move by a word,
and holding a letter repeats it. The accent picker does not open in TermHQ; accents
typed with <kbd>Option</kbd> work as usual.

## Voice

| Action | Shortcut |
|---|---|
| Voice dictation (start / stop) | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Space</kbd> |
| Hold to talk (opt in) | hold <kbd>Space</kbd>, or the key you set |

The one chord that does not move to <kbd>⌘</kbd> on macOS:
<kbd>⌘</kbd>+<kbd>Alt</kbd>+<kbd>Space</kbd> is Finder's search window, while
<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Space</kbd> collides with nothing a shell
wants. It dictates into the focused terminal, or into the text field you are
typing in.

Hold to talk is a hold, not a chord, so it lives in **Settings → Voice** rather
than here: turn it on there and set its key by pressing it — any single key,
Right Ctrl included. See [Dictation](/docs/dictation/).

## Why Ctrl+C does two things

In a terminal, <kbd>Ctrl</kbd>+<kbd>C</kbd> means "interrupt", and that meaning
cannot be given away — it is how you stop a runaway process. But when text is
selected, "interrupt" is almost never what you meant.

So TermHQ copies when there is a selection and interrupts when there is not.
This is what Windows Terminal does, and it is safe because copying clears the
selection: a <kbd>Ctrl</kbd>+<kbd>C</kbd>
that copies when you meant to interrupt costs one extra keypress and never more,
because the next one finds nothing selected.

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>C</kbd> is the unconditional copy, and the
one you can rebind. The plain-<kbd>Ctrl</kbd> rule is off on macOS, where
<kbd>⌘</kbd>+<kbd>C</kbd> already copies, and off in ultra focus.

## Rebinding

**Settings → Shortcuts** lists every action with its current chord, under six
headings — Open panes, Source Control, Terminals, Focus & layout, Arrange without
the mode, App — so you find one by what it does rather than by scanning all of
them. The search box at the top of Settings finds an action by its name, by what
it does or by its chord, and takes you to its row.

Click a row and press the combination you want. To leave an action with no shortcut at all, use
the slashed-key button that appears beside the chord while you are recording —
<kbd>Backspace</kbd> does the same thing, but only if you already knew that, and
while recording every other key means "use this one". Only your overrides are
stored — anything you have not touched follows the default, so defaults can
improve between versions without overwriting your choices.

Recording stops if you leave the list — switching category, typing in the search
box, or closing Settings — so a recording you walked away from can never land on
a row you are no longer looking at.

A chord can belong to exactly one action, so taking an occupied one asks first: a
confirm card names the action that currently holds it and says it will be left
**unassigned**. Per-row reset works the same way in reverse — if that action's
default has since been given to something else, resetting tells you whose chord
it is taking back. Once anything differs from the defaults, the section ends with
a count and a **Reset all shortcuts** button.

An action you have unassigned is still listed in the command palette and still
runnable from it, so dropping a chord never costs you the command.

The palette also says when an action **cannot do anything right now** and why —
*only one pane in the grid* beside Arrange panes, *voice is off in Settings*
beside Voice dictation, *the focused pane is an editor, not a terminal* beside
the ones that need a shell. Those rows are dimmed but still listed and still
runnable, because the palette is how you find an action in the first place, and
hiding one teaches you nothing about what it needs. A row keeps to one line, so a
long reason is cut short there; the details pane
(<kbd>Ctrl</kbd>+<kbd>D</kbd>) gives it whole.

A chord gets the same treatment. When its action has nothing to do right now,
TermHQ does not swallow the key: it goes on to the focused pane, where it may
mean something to the program running there.

### Three actions want a terminal

Running an agent by number and voice dictation type into a shell, and Copy
selection copies a terminal's selection, so all three want a **terminal** focused
rather than just any pane. The first two also need that terminal's shell to be
running — a terminal whose shell has ended refuses them — and the agent picker
refuses an [SSH pane](/docs/ssh/) as well, because the agents it offers are the
ones found on this machine and the command would run on the far host.

Dictation can also start in one of TermHQ's own text fields — the commit box, a
search box, a browser pane's address bar — and types there. See
[Dictation](/docs/dictation/).

With an [editor](/docs/editor/) or a [browser pane](/docs/browser-panes/) in
front, all three refuse: the palette says which kind of pane is in the way, and
the chord goes on to the pane rather than doing something that could not work.

You are not left without a way to copy: an editor and a browser each handle
<kbd>Ctrl</kbd>+<kbd>C</kbd> themselves.

## Seeing what a key did

**Settings → Shortcuts → Show shortcuts on screen** (off by default) puts a card
on screen for each chord you press, saying **what the app did with it**: ran an
action, nothing bound, the editor kept it (or it was the editor's own key), ultra
focus passed it through, the action could not run — with the reason the palette
would give — or a text field kept it (*typing — … not run*).

It is there for demos and screen recordings, and for the moment a chord seems to
do nothing and you want to know which of those it was. Only keys held with
<kbd>Ctrl</kbd>, <kbd>Alt</kbd> or <kbd>⌘</kbd> and the function keys are ever
shown — it cannot display your typing.

## What is not rebindable

A few behaviors answer to terminal state or to the mouse rather than to a chord,
so they are not keymap entries: paste
(<kbd>Ctrl</kbd>+<kbd>V</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> /
<kbd>Shift</kbd>+<kbd>Insert</kbd>), right-click, and <kbd>Ctrl</kbd>+scroll zoom.

In a program that reads the mouse — full-screen Claude Code, Codex, vim, tmux —
the right-click belongs to the program. Hold <kbd>Shift</kbd> (<kbd>Option</kbd>
on macOS) and TermHQ takes it, and <kbd>Shift</kbd>+drag makes TermHQ's own
selection.

The two mouse behaviors have settings of their own instead. **Settings → Terminal
→ Right-click in a terminal** chooses between a menu — Copy, Paste, Select all,
Clear and Find — and copying the selection, or pasting when there is none;
*Automatic*, the default, is the menu on macOS and copy-or-paste on Windows.
**Settings → Terminal → Zoom controls** turns <kbd>Ctrl</kbd>+scroll zoom off.

Bare arrow keys cannot be keymap entries either — they would break every TUI — so
TermHQ uses them only where you have gone on purpose: arrange mode, the stash
shelf, a gutter between panes that you have tabbed to (the arrows move it,
<kbd>Enter</kbd> evens it up), the Files panel, the status bar's lists of closed
and waiting panes, the command palette, the workspace picker, the Worktrees view,
and menus. None of them is a standing binding.

## Five defaults that take a key from your shell

Most of TermHQ's shortcuts are chosen so the shell loses nothing. Five are not,
and it is better that you hear it here than discover it:

| Chord | What it takes on Windows |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>B</kbd> (sidebar) | Page-backward in Vim's normal mode; cursor-backward in shell line editing. |
| <kbd>Ctrl</kbd>+<kbd>P</kbd> (settings) | Previous-command history, for anyone who walks history with it instead of ↑. |
| <kbd>Ctrl</kbd>+<kbd>F</kbd> (find) | Page-forward in Vim's normal mode and `less`; cursor-forward in shell line editing. |
| <kbd>Ctrl</kbd>+<kbd>J</kbd> (new terminal) | Newline — to a shell, <kbd>Ctrl</kbd>+<kbd>J</kbd> *is* <kbd>Enter</kbd>. |
| <kbd>Ctrl</kbd>+<kbd>W</kbd> (workspaces, in a terminal) | Delete-word-backward in shell line editing; the window commands in Vim's normal mode. |

<kbd>Ctrl</kbd>+<kbd>W</kbd> is taken only while **Workspaces** keeps its
default chord and no action of yours is bound to <kbd>Ctrl</kbd>+<kbd>W</kbd>.
Give **Workspaces** another shortcut, or none, and it goes back to the shell;
ultra focus passes it through as well.

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd>/<kbd>→</kbd> also costs PowerShell
its word-selection. That one was a deliberate trade: pane navigation that works
in every shell, against one editing convenience in one shell.

None of this applies on macOS. There every shortcut hangs off <kbd>⌘</kbd>, which
never reaches the terminal at all, so there is nothing to collide.

Any of them can be rebound or cleared in **Settings → Shortcuts**, per machine.

## When a text field or a dialog has focus

TermHQ's own text fields — a browser pane's address bar, the commit box, a
search box, a pane's name while you rename it — and anything under an open
dialog get their keys first. There only the launchers run: the command palette,
Settings, Workspaces, Connect via SSH, Worktrees, and voice dictation, which types
into the field you are in. Every other chord is left to the field or the dialog, so
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> in the commit box does not maximize
the pane behind it, and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd> /
<kbd>→</kbd> select by word as they do in any text box.

There are two exceptions. In a browser pane's own fields — its address bar, its
find bar, its name while you rename it — the pane-focus shortcuts still move the
keyboard out of the pane, so it can always leave a browser pane. And in the
stash shelf's filter every shortcut runs, putting the list away first; only the
filter's editing keys stay with it.

A confirmation question, such as the update's "restart now?", is stricter: while
it is open no shortcut runs, not even a launcher. <kbd>Esc</kbd> answers the
question and leaves the view under it open; the button it stands for shows the
key. <kbd>←</kbd> and <kbd>→</kbd> move between the buttons, as in a system
dialog.

A terminal's input and an editor's are not text fields in this sense. They keep
their keys by the rules on the rest of this page.

## When an editor pane has focus

An [editor pane](/docs/editor/) binds keys of its own, and they are bound *in
the pane* so your shell loses nothing to them: <kbd>Ctrl</kbd>+<kbd>S</kbd> still
freezes a terminal's output, and the editor's <kbd>Ctrl</kbd>+<kbd>W</kbd> closes
a tab only inside the editor. The full set is on the [editor page](/docs/editor/).

Three app chords also step aside for the editor, because the editor binds them to
something you are more likely to want while typing:

| Chord | The editor uses it for |
|---|---|
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | Its own find bar, instead of terminal scrollback search |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>L</kbd> | Select all occurrences, instead of the favorites picker |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> | Reopen the last closed tab, instead of opening Worktrees |

On macOS, <kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> joins them — there it is the
standard redo, so redo wins over Maximize. On Windows redo also has
<kbd>Ctrl</kbd>+<kbd>Y</kbd>, so Maximize keeps its chord.

The pane-focus chords stay in the editor too: there
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+arrow selects text, as it does in any text box.

**Settings → Editor → Editing shortcuts stay in the editor** turns the yielding
off and runs the app action everywhere, pane focus included. Ultra focus hands
over every key regardless.

## When a browser pane has focus

A [browser pane](/docs/browser-panes/) is a real web page, and a web page wants
keys too. On Windows and macOS, TermHQ's chords are taken before the page sees
them, so pane focus, arrange mode, stash, close, maximize and the pickers all
work with a page focused exactly as they do with a terminal focused. Afterwards
the keyboard goes where the result needs it — back into the page, or into the
app for arrange mode's arrows and a picker's digits.

A short list is deliberately left to the page:

| Chord | Who gets it | Why |
|---|---|---|
| <kbd>Ctrl</kbd>+<kbd>F</kbd> | The page | Its own find bar is the one you meant |
| <kbd>Ctrl</kbd>+<kbd>=</kbd> / <kbd>-</kbd> / <kbd>0</kbd> | The page | The browser engine's own zoom |
| Copy | The page | Same |
| <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> | The page | It would type into a terminal that is not there |
| <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Space</kbd> | The page | Same — dictation needs somewhere to write |

On macOS the first two rows are the pane's instead. The page's engine shows no
find bar of its own there, so <kbd>⌘</kbd>+<kbd>F</kbd> opens the pane's find
bar, and <kbd>⌘</kbd>+<kbd>=</kbd> / <kbd>-</kbd> / <kbd>0</kbd> still zoom the
page, with TermHQ doing the zooming. macOS also gives a focused page the usual
browser keys, unless your keymap has claimed them: <kbd>⌘</kbd>+<kbd>L</kbd> for
the address bar, <kbd>⌘</kbd>+<kbd>[</kbd> and <kbd>⌘</kbd>+<kbd>]</kbd> for back
and forward, <kbd>⌘</kbd>+<kbd>R</kbd> to reload.

The address bar is one of TermHQ's own text fields, so while you type an address
only the launchers and the pane-focus shortcuts run — see
[When a text field or a dialog has focus](#when-a-text-field-or-a-dialog-has-focus).

Ultra focus (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd>) hands a browser pane
every key except its own toggle, the same bargain it makes with a terminal.

## When a terminal program wants the same key

Terminal programs such as Vim have their own shortcuts, and some collide with
TermHQ's. For example, on Windows, <kbd>Ctrl</kbd>+<kbd>B</kbd> opens the sidebar
instead of paging backward in Vim's normal mode.

Two ways out:

1. **Rebind or clear** the TermHQ action in **Settings → Shortcuts**.
2. **Ultra focus** (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd>) — hands every
   keystroke to the terminal and turns TermHQ's shortcuts off. That includes
   <kbd>Ctrl</kbd>+<kbd>V</kbd>, which normally pastes on Windows, so Vim can
   receive it to enter visual block mode. On macOS it always reaches Vim.

Two things stay TermHQ's by design even in ultra focus:
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> still pastes — it is not a control
code, so no TUI can want it — and mouse behaviors are unaffected, so right-click
and <kbd>Ctrl</kbd>+scroll zoom keep working. Its own chord stays live too,
because a mode with no keyboard exit is a trap; a badge appears in the title bar
and can be clicked to leave, and the focused pane's edge breathes in the
attention color while the mode is on.

Ultra focus is deliberately not remembered across restarts. A mode that outlives
a launch is a mode you can be stuck in without knowing why.
