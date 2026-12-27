---
title: "The editor"
metaTitle: "Code editor panes with VS Code keys — TermHQ"
weight: 36
description: "Editor panes: files as tabs, saving that cannot lose work, reading markdown and CSV, video, sound and PDF, and the keys a VS Code hand already knows."
---

A pane can hold a file. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> opens an
empty editor pane, and it behaves like every other pane — drag it, stash it,
maximize it, resize it, zoom its text, and find it where you left it when the
workspace comes back.

Its header works the way a terminal's does, with [its open files as
tabs](#files-are-tabs) where a terminal has its name and path. Double-click the
end of the header to maximize the pane, and right-click
for **Rename…** or **Move to workspace…**. <kbd>F2</kbd> on the header renames
the pane. The
header's tools — **Stash**, **Maximize**, and the reading view for a markdown
or CSV file — show [while you use the mouse in that
pane](/docs/panes-and-layout/#the-pane-header). On
a narrow pane they move into a **⋯** menu, so Close is always in reach.

TermHQ is still a terminal, not an IDE. The editor exists for the edit you make
*while* something else is running: the config line an agent asked about, the
README you are reading, the fix that is faster to type than to explain.

## Moving an editor to another workspace

Choose **Move to workspace…** from the editor's header menu, or press
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>
on macOS). Choose an open or saved workspace, or type a new name and choose
**Create & move**. The
whole pane moves with its tabs in order and its unsaved text; moving does not
save those files to disk.

If a file is already open in the destination with different text, the move
stops without replacing either copy. Matching copies can share the same
buffer there. Undo history and cursor/scroll positions are rebuilt in the
receiving window. See [Moving a pane](/docs/workspaces/#moving-a-pane-to-another-workspace)
for keyboard controls and destination requirements.

## Opening a file

The Files panel is the daily door. **Double-click** a file and it opens in the
editor pane you last used — or opens a new one if you have none. **Right-click**
gives you the choice: *Open in editor*, *Open in new editor pane*, or the
external routes — the system default, your IDE, and the editors grouped under
**Open with**, terminal editors included. The same menu can reveal the file in
File Explorer or Finder with the file selected (on Linux it opens the containing
folder), **Copy path**, **Copy relative path** — the path from the panel's
root — and **File history**, which opens the file's history in the Git panel.

You can also drag a file onto an editor pane — out of the Files tree, or from
your desktop — and it opens there as a tab. An empty cell in the grid offers
**New terminal** and **Open file…**; a file picked there opens in a new editor
pane in that cell.

Opening a file that is already open just switches to its tab. Opening it in a
*different* pane gives you a second live view of the same file — type in one and
the other keeps up, because both are looking at the same file rather than at two
copies of it. Duplicating an editor pane does the same thing for every tab at
once: a second view of the same files, not a copy of them.

If the appropriate editor is stashed, opening a file brings it back into the
grid. An editor that already holds that file is preferred, so opening it again
does not leave duplicate editors on the shelf.

An empty editor pane has an **Open file…** button that goes through the system
picker, for when the Files panel is closed or showing the Git tab.

## Files are tabs

An editor's open files are tabs in the pane's own header. The open one takes the
page's color; the others are names, each with an **×** under the pointer. Drag a
tab along the row to reorder it, or out of the row to move the whole pane. Click
a tab with the scroll wheel to close it, or right-click it for **Close tab**,
**Close other tabs**, **Close tabs to the right** and **Copy path**.

More tabs than fit fade out at the end of the header. Scroll them with the wheel
anywhere on the header, or by the thin bar that appears with the mouse; the row
comes back to the open tab when you click or type in the file again. Every tab
carries the same
file-type icon the Files panel uses, so the tree and the tabs always show the
same picture. Two tabs with the same name each show their parent folder, so
`index.ts` from `src` and `index.ts` from `lib` can be told apart.

The selected tab is exposed to accessibility tools. When the tabs have
keyboard focus, the left/right arrows switch files, and <kbd>Home</kbd> or
<kbd>End</kbd> selects the first or last tab. The shortcuts below still work
from inside the editor.

The active tab renames the pane and sets its working directory, which means the
Files and Git tabs follow what you are editing exactly as they follow a shell.

| Action | Shortcut |
|---|---|
| Next / previous tab | <kbd>Ctrl</kbd>+<kbd>Tab</kbd> / <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Tab</kbd> |
| Next / previous tab, again | <kbd>Ctrl</kbd>+<kbd>PageDown</kbd> / <kbd>Ctrl</kbd>+<kbd>PageUp</kbd> |
| Jump to a tab | <kbd>Ctrl</kbd>+<kbd>1</kbd> … <kbd>Ctrl</kbd>+<kbd>8</kbd> |
| Jump to the last tab | <kbd>Ctrl</kbd>+<kbd>9</kbd> |
| Reopen the tab you just closed | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> |
| Close the tab | <kbd>Ctrl</kbd>+<kbd>W</kbd> |
| Save | <kbd>Ctrl</kbd>+<kbd>S</kbd> |
| Save every unsaved file in the window | <kbd>Ctrl</kbd>+<kbd>K</kbd> then <kbd>S</kbd> |

Tab cycling wraps, so with two tabs open one chord flips between them.
<kbd>Ctrl</kbd>+<kbd>9</kbd> is the *last* tab however many there are, the way it
works in a browser. <kbd>Ctrl</kbd>+<kbd>W</kbd> on the last remaining tab closes
the pane.

On macOS, <kbd>⌘</kbd> replaces <kbd>Ctrl</kbd> in all of these — with one
exception: <kbd>Ctrl</kbd>+<kbd>Tab</kbd> stays <kbd>Ctrl</kbd> on every
platform, because that is the cycle-through-tabs key everywhere.

Those chords are bound inside the pane, which is why they cost your shell
nothing: <kbd>Ctrl</kbd>+<kbd>S</kbd> still freezes a terminal's output and
<kbd>Ctrl</kbd>+<kbd>W</kbd> still deletes a word, everywhere except an editor.

## Going back

<kbd>Alt</kbd>+<kbd>←</kbd> and <kbd>Alt</kbd>+<kbd>→</kbd> walk back and forward
through the places you have been, so a go-to-definition that landed somewhere
unhelpful is one key from being undone. On macOS these are
<kbd>Ctrl</kbd>+<kbd>-</kbd> and <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>-</kbd>,
because <kbd>Alt</kbd>+arrow is word movement there.

The history belongs to the pane, not the window. With three editors open, going
back in one never scrolls another you were not looking at.

## Editing

<figure class="clip"><video class="clip-video" src="/media/clips/14-edit-and-save.mp4" poster="/media/clips/14-edit-and-save.jpg" width="1280" height="720" muted loop playsinline preload="none" controls aria-label="Editing a file and saving it."></video><figcaption>Editing a file and saving it.</figcaption></figure>

The editing surface is Monaco — the engine behind VS Code — so multi-cursor,
column selection, find and
replace, bracket matching and the rest of the usual moves are already there. It
uses your terminal font, and <kbd>Ctrl</kbd>+<kbd>=</kbd> / <kbd>-</kbd> /
<kbd>0</kbd> zoom one pane's text exactly as they do a terminal's, as does
<kbd>Ctrl</kbd>+wheel (<kbd>⌘</kbd>+wheel on macOS), each showing the new size
low in the pane — on top of a base size that
follows your terminal font until you turn **Settings → Editor → Font size
follows the terminal** off and set the editor's own. That panel also carries
soft word wrap and the minimap, both off by default, and a reference list of
Monaco's own keys.

The editor wears the active theme, including its surface, cursor, selections,
menus, suggestions, diffs, and syntax. Built-in and hand-made themes draw syntax
from the
terminal palette, so an editor and terminal beside each other belong to the same
workspace. Themes imported from Open VSX keep their own editor colors and syntax
rules; where TermHQ improves one, the parts that were hard to see are improved
here too. See [Theming](/docs/theming/).

A picture or video behind your terminals can sit behind the editor as well,
including the Markdown views. Turn on **Settings → Appearance → Show background
in editor**, a row that appears once you have chosen a background. It starts
off, and it uses the same transparency as your terminals. With **Improve text
contrast** on, as it is by default, comments and line numbers are kept readable
over it, and the background is toned down behind the text.

<kbd>Ctrl</kbd>+<kbd>F</kbd> opens find and replace while an editor is
focused, in a bar that looks like a terminal's, rather than the terminal's
scrollback search. That is one of a small set
of chords the editor keeps for itself — see
[Keyboard shortcuts](/docs/keyboard-shortcuts/#when-an-editor-pane-has-focus).

For diagnostics, hover, completion, go-to-definition and formatting, see
[Language servers](/docs/language-servers/). Those come from tools you install;
TermHQ ships none. Without one, TypeScript, JavaScript and JSON files are still
checked for syntax errors.

## Saving cannot lose your work

Every save writes to a temporary file first and then swaps it into place, so a
save that fails partway — a full disk, a permission, a read-only file — leaves
the original exactly as it was. You get a card naming which of those happened, a
**Retry**, and your edits still sitting in the buffer. A save that lands shows
**Saved** on the pane for a moment.

Saves are also guarded against overwriting someone else: if the file changed on
disk since you opened it, TermHQ notices before writing rather than after.

### When the file changes underneath you

Agents write files. So do formatters, `git checkout`, and the pane next door.

- **With no unsaved edits**, the tab quietly reloads within a second or two,
  keeping your cursor and your undo history.
- **With unsaved edits**, a card appears offering three honest options:
  **Compare** (a side-by-side diff of disk against what you typed), **Reload from
  disk** (throw your edits away), or **Keep my changes** (your next save wins,
  and you knew it would).

A file deleted while you have it open is flagged rather than closed. The card
waits 800 ms first — a program that saves by writing a new file and renaming it
over the old one looks like a delete for an instant — and then offers
**Dismiss**, **Close tab**, or **Save to restore it**, which writes your buffer
back to disk.

These cards arrive on the file's schedule, not yours, so they are careful with
the keyboard. A card takes it only in the pane you are using, and then it
focuses the card itself rather than one of its buttons, so an <kbd>Enter</kbd>
meant for another pane can never answer it. <kbd>Esc</kbd> returns the keyboard
to your text.

Renaming a file or folder in the Files panel carries open tabs along to the new
name. A tab with unsaved edits stays where it was, because its buffer holds the
only copy of that work; its card then reports the file as deleted, and saving
writes it back under the old name.

## Closing without losing work

Three guards, at three scales:

1. **Closing a tab** with unsaved edits asks Save / Don't save / Cancel.
2. **Closing a pane** asks once about every unsaved file about to lose its last
   view — *Save all and close*, *Discard and close*, or *Cancel*. A file still
   open in another pane needs no question — it is not going anywhere.
3. **Closing the window** with unsaved work anywhere stops, lists each unsaved
   file with its folder, and offers *Save & quit* (with the count, *Save 3 &
   quit*, for several files), *Quit without saving*, or *Cancel*. While it
   saves, each file checks off and the button counts along (*Saving 2 of 3*).
   A file that can't be written keeps the question open and says why, and the
   button becomes *Try again* for what is left.

Deleting the workspace you are in, from the
[workspace picker](/docs/workspaces/), is the exception: the window closes
without that question, and nothing is saved. The picker's own warning counts
the unsaved files that would be lost, with the keyboard on *Cancel*.

## If the app dies instead

Those guards cover the endings you choose. Unsaved text is also mirrored to disk
about a second and a half after you stop typing, so the endings you do not
choose — a crash, an end-task, a power cut — do not take your work either.

When the file reopens, the tab comes back still unsaved, dirty dot and all. There
is no "restore your work?" prompt, because the answer to that question is always
yes; one undo reaches the version on disk if the restore was unwanted. If the
file *also* changed while the app was gone, you get the ordinary conflict card
instead.

Records clear the moment they stop being true — on save, on reload, on undoing
back to the saved text, on closing the tab. **Settings → Editor → Recover unsaved
changes after a crash** turns the whole thing off and deletes anything it had
mirrored. Text over 4 MB is not mirrored.

An *orderly* quit deliberately does not preserve unsaved buffers. The quit guard
above exists so that is always a decision you made rather than a surprise.

## Reading markdown

A `.md` tab has three views, and each chord toggles:

| View | Chord | What you get |
|---|---|---|
| Source | — | The file as text |
| Split | <kbd>Ctrl</kbd>+<kbd>K</kbd> then <kbd>V</kbd> | Source on the left, rendered on the right |
| Full | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> | The rendered page, filling the tab |

On macOS those are <kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> and
<kbd>⌘</kbd>+<kbd>K</kbd> then <kbd>V</kbd>. The header button walks all three if
you would rather not learn the chords, and the split divider drags wherever you
want it — double-click to even it up.

Saving and closing work the same in every view, so
<kbd>Ctrl</kbd>+<kbd>S</kbd> and <kbd>Ctrl</kbd>+<kbd>W</kbd> still do their jobs
while you are reading. **Find is the one that moves you**: the rendered page has
no search of its own, so <kbd>Ctrl</kbd>+<kbd>F</kbd> flips the tab back to
source and opens the find bar there rather than appearing to do nothing.

**The two halves scroll together**, anchored on the source line each rendered
block came from rather than on a percentage of the two heights, so a long table,
a code fence or an image cannot drift them apart.

The view belongs to the **tab**, so a README can sit rendered beside code that
stays source. And it renders the **buffer**, not the file: your unsaved edits
show up, and an agent rewriting the file redraws it.

Headings, tables, quotes and code blocks are themed from the same colors as the
rest of the app, so an imported theme carries the preview with it. **Code fences
are syntax highlighted**, by the same colorizer the editor uses on the file
itself — so a fence is painted in the theme you are already wearing, and
switching themes recolors it. A fence tagged with a language name the editor
does not know simply renders plain. Relative links
open as another tab in the same pane; web links open a
[browser pane](/docs/browser-panes/).

**Images show**, from the web over `https` and from beside the file, such as
`docs/logo.png`, and a GIF keeps playing while you type. One that isn't there
leaves its description. One current limit: `[[wikilinks]]` render as plain text.

> **A document is never trusted.** Real READMEs contain HTML, so the preview
> keeps what merely presents — centered blocks, badge images, collapsible
> sections, and the checkboxes of a `- [x]` task list — and drops anything that
> could run, embed, restyle or navigate somewhere of its own accord. Link
> destinations are limited to safe ones.

### CSV files as tables

A `.csv` or `.tsv` file opens as text, and the same header button, or
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>
on macOS), shows it as a table; press it again to go back to the text. The
heading row and the row numbers stay in place while you scroll, and numbers line
up at the right. TermHQ works out by itself whether commas, semicolons or tabs
separate the columns. The table shows your unsaved edits too, but it is for
reading: make changes in the text.

## Video, sound and PDF

Double-click a video, a sound file or a PDF in the Files panel and it opens in a
tab like any other file. If the file changes on disk, it is loaded again.

- **Video and sound** get a player with volume, speed and full screen.
  <kbd>Space</kbd> plays and pauses, and the arrow keys skip. Nothing starts by
  itself, and hiding the pane pauses it. Come back to the tab and it is where you
  left it, at the volume you last chose.
- **PDFs** open in your system's own viewer, inside the pane. TermHQ's shortcuts
  still work while the keyboard is in it.

The player is the one built into your system, so what plays depends on the
computer. MP4 is the safe choice; MOV, MKV and H.265 play on some computers and
not on others. A file it can't play says so and offers **Open in the default
app**.

In a [server workspace](/docs/remote-workspaces/#looking-at-files), all of this
works on the other computer's files, with nothing to download first.

## Images, binaries, and very large files

Images (PNG, JPEG, GIF, WebP, SVG and friends) open in an image view, as a tab
like any other file, large ones included. Other binary files, anything that is
not UTF-8 text, and text files over 20 MB get a plain notice rather than a mangled
buffer. SVG opens as a picture — to edit one as text, use the Files panel's
**Open with** routes.

## The Files panel while you edit

With an editor focused on a file inside a git repository, the Files panel roots
itself at the **repository** rather than at the file's own folder, expands the
tree down to that file, and keeps its row highlighted — the shape VS Code's
explorer uses. A file outside any
repository falls back to the folder view, and terminals are never affected
either way. The Git tab shares the Files panel's folder, so it shows the same
repository. The open file's is the only row that stays lit: the one under the
pointer and the one you clicked last are lit while you use the mouse in the
panel.

Wandering the tree yourself is respected: nothing yanks the view back until the
file you are editing actually changes. Browse to another folder from the path
at the top of the sidebar, and **Follow**, at the end of the path, brings
the view back to the file's repository. **Settings → Editor → Files panel
shows the repo while editing** turns it off.

Inside a repository, the tree also shows where things stand with Git: a changed
file's name is tinted and carries its status letter, a folder holding changes
is marked with a dot, and names Git ignores are slightly gray — hover one and it
says "Ignored by Git". Outside a repository, nothing in the tree looks different.

The tree draws a hairline down each level of indentation so a deeply nested file
still reads as belonging to its folder. Most stay invisible until your pointer is
in the panel; **the deepest open folder on each branch stays lit**, so "how far
down am I on this side" is answerable at a glance.

Saving a file refreshes its row in the tree, so a size shown there is the size
on disk rather than the size from the last listing.

## Files to and from the desktop

A file in the Files panel is the same file your system's file manager shows, and
it moves between the two the usual way:

- **Copy, cut and paste.** **Cut**, **Copy** and **Paste** in the right-click
  menu, or <kbd>Ctrl</kbd>+<kbd>X</kbd>, <kbd>C</kbd> and <kbd>V</kbd>
  (<kbd>⌘</kbd> on macOS) on the selected row. Copy in the panel and paste in
  File Explorer or Finder, or the other way round. **Paste** is in a folder's
  menu and in the empty space below the rows. A file you cut and paste keeps its
  open editor tabs. **Copy path** still copies the path as text.
- **Drag files in.** Drop them on a folder, or on the space below the rows; the
  folder they will go into lights up.
- **Drag a file out.** Drag it past the edge of the window and drop it on the
  desktop, in a folder or in another app.

Dragging always copies; to move a file, cut and paste it. Nothing is replaced
without asking. Windows shows its own progress and asks when a name is already
taken, and on a Mac the new file becomes "name copy".

In a [server workspace](/docs/remote-workspaces/) the files are on the other
computer, so these are not offered. Use
[**Download…**](/docs/remote-workspaces/#downloading-a-file) there.

## What it does not do yet

- No creating, renaming or deleting files from the editor — the Files panel's
  right-click menu is where that lives.
- Cursor position survives tab switches, stashing, and switching a window to
  another workspace and back, but not an app restart.
- UTF-8 only.
- A read-only file refuses to save and says why, rather than offering to change
  the file's permissions for you.
