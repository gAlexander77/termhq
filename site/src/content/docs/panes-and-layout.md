---
title: "Panes and layout"
metaTitle: "Tile, resize and stash terminal panes — TermHQ"
weight: 30
description: "Tile and resize panes, move running terminals and editors between workspaces, arrange from the keyboard, maximize, stash, and undo a close."
---

Everything TermHQ opens is a pane in a tiled grid. Nothing hides behind a tab.

There are three kinds. All share the grid's resize, rearrange, maximize and
stash controls:

| Pane | Opens with | Holds |
|---|---|---|
| Terminal | <kbd>Ctrl</kbd>+<kbd>J</kbd> | A shell |
| [Browser](/docs/browser-panes/) | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> | A web page |
| [Editor](/docs/editor/) | <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> | Files, as tabs |

An [SSH connection](/docs/ssh/) opens as a terminal pane too, once you turn SSH
on in **Settings → SSH → SSH connections**; it is off by default.

## The slot grid

Every pane occupies a rectangle of grid cells. Move, swap, and grow panes to
arrange your workspace; opening and closing panes can repack the grid to fit.

That is the arrangement. How wide each cell is, is a separate and much simpler
question — see [Resizing panes](#resizing-panes) below.

There is no limit on how many terminals you can open. The grid keeps growing to
hold them, and two presets in the title bar decide the shape:

- **Grid** — kept square-ish. Four panes make a 2×2, five to nine go three wide,
  ten to sixteen go four wide, and so on.
- **Columns** — every pane is a full-height strip, however many there are.

Each workspace keeps its own choice, and switching keeps the panes in the order
you read them. **Switch between Grid and Columns** does it from the keyboard
once you give it a shortcut in **Settings → Shortcuts**.

When the columns no longer fit the window, the grid scrolls sideways rather
than squeezing them, and once the rows reach their smallest height it scrolls
down the same way. A window too narrow for both the sidebar and the grid
closes the sidebar first, and opens it again once there is room, without
changing your sidebar setting.

Past the point where everything still fits comfortably, the answer is usually to
park what you are not watching on the shelf, or fill the screen with one pane —
both below, and neither stops anything running.

A pane you drop or arrange stays exactly where you put it. The cell it left
stays open, and the panes around it stay where they were. Only opening or
closing a pane, or switching between Grid and Columns, packs the grid again.

A single terminal fills the whole grid area rather than sitting in one
half-width cell. Spawning or cloning splits it back into the grid.

In Grid, an empty cell offers **New terminal** and **Open file…**, and whatever
you open from one lands in that cell.

## Pane style

The grid has two looks, chosen in **Settings → Appearance → Pane style**.
**Spaced**, the default, keeps a small gutter between terminals and rounds
their corners. **Boxy** removes both — terminals meet edge to edge with
square corners, the tiling-window-manager look. Borders stay on in either
style, so two terminals never blur into one, and switching is instant: no
pane reflows or resizes, only the chrome around it changes. The sidebars follow
the style: in Boxy, Files and Git are square tabs, and both sidebars' headers
line up with the panes'.

Either way, the boundary between two panes is a resize handle; boxy simply puts
it on the seam where they meet instead of in a gutter.

**Settings → Appearance → Dim unfocused panes** washes every pane but the
focused one toward the theme's background, so the one you are typing into
stands out. It is off by default, and clicks still reach the dimmed panes.

## Pane motion

Panes move rather than jump. When they swap, move or resize, they glide into
place. A new pane settles into its cell with a quick fade while the others
glide aside, and a closed pane fades from its place as the grid closes up
under it. Stashing flies a pane down into the shelf's count, which bumps as it
lands, and restoring one rises back out into its cell. Maximize grows a pane
from its cell until it fills the grid, and Restore shrinks it back. The sidebar
slides in and out while the panes glide beside it, and a workspace appears in
one fade, already laid out.

**Settings → Appearance → Animate panes** turns all of it off. It is on by
default; off, panes jump straight to where they go. Reduced motion in your
system settings turns it off too.

## The pane header

Every header starts with a mark that says what the pane is: a prompt for a
terminal, a globe for a browser, and for an editor the icon of the file in its
first tab. It lights on the focused
pane and pulses in the attention color when a run goes quiet.

The header's buttons come with the mouse. They show only in the pane you are
using the mouse in, focused or not, and go once it has rested in one spot for
five seconds or has left, so a pane you are typing in gives its name and path
the whole header. Resting the pointer on the header itself keeps them, and so
does an open menu. They also show when <kbd>Tab</kbd> reaches one, and Close is
always there. **Settings → Appearance → Always show pane buttons** keeps them
out in every pane.

A terminal keeps the engine it was opened with. While that differs from the one
**Settings → Terminal → Terminal engine** names, its header carries a small tag
saying which it runs, *xterm.js* or *Ghostty*; hover it for what that means.

A terminal's header shows its whole working directory. When the path does not
fit, the start gives way first and the folder's own name stays. Hover the path
to read all of it, and right-click the header for **Copy path**.

- **Double-click the header**, name included, to
  [maximize](#maximize) the pane.
- **Middle-click the header** (click the scroll wheel) to close the pane, as on
  a browser tab. It closes exactly the way the header's own close button does.
- **Right-click a terminal's header** for **Rename…**, **Copy path**,
  **Reveal in File Explorer** (**Reveal in Finder** on macOS), the pane's own
  actions, **Move to workspace…** when another workspace is open,
  **Refresh** and **Close**. An editor's header menu offers **Rename…** and
  **Move to workspace…**, with a [tab's own actions](/docs/editor/#files-are-tabs)
  first when you right-click a tab. A browser's header right-click renames it.
- **Refresh** is for a terminal that looks wrong: stale rows, broken
  characters, a half-drawn screen. It draws the terminal again from what it
  holds, and asks a full-screen program to draw its own screen again. Your
  shell and its output are left alone.
- **<kbd>F2</kbd> renames** while the keyboard is on the header's buttons. In
  the terminal itself, <kbd>F2</kbd> stays with the program.
  **Rename the focused pane** does it from anywhere, once you give it a
  shortcut in **Settings → Shortcuts**.

- **The star** opens a menu of one row, **Add to favorites** or **Remove from
  favorites**, so a stray click changes nothing. It is solid when the pane's
  folder is a favorite.
- **Open in IDE** is in the right-click menu, and opens the pane's folder in
  [the editor you chose](/docs/agents/#directory-awareness).

## Rearranging with the mouse

<figure class="clip"><video class="clip-video" src="/media/clips/04-drag-a-pane-to-swap.mp4" poster="/media/clips/04-drag-a-pane-to-swap.jpg" width="2560" height="1440" muted loop playsinline preload="none" controls aria-label="Drag a pane by its header and drop it on another pane to swap them."></video><figcaption>Drag a pane by its header and drop it on another pane to swap them.</figcaption></figure>

Drag a pane's **header** when more than one pane is visible. A lone pane's
header stays put. A translucent copy of the header follows the pointer,
so it stays clear which pane you picked up, and names what letting go would
do: **Swap**, **Move here**, **Grow** or **Shrink to here**. A tinted zone shows
exactly where the pane will land and glides from one target to the next as the
pointer travels. Press <kbd>Esc</kbd> at any point to cancel.

It is one gesture family, borrowed from Windows snap:

| Drop target | Result |
|---|---|
| Onto another pane | The two **swap** places |
| The near side of a free cell in line with the pane | The pane **grows** over it, and over every free cell on the way |
| Past the middle of that cell, or any other free cell | The pane **moves** there, keeping its size where it fits |
| Onto one of its own cells, when it spans several | It **shrinks** to that cell |

So a short drag stretches a pane into the space beside it and a long one moves
it, with no key to hold and no pause to wait out. The middle of a cell keeps
whichever the zone was already showing, so a hand that stops there does not
flicker between the two, and resting the pointer changes nothing. The cell you
pressed the header over needs a clear drag before it counts, so a press that
wanders costs a pane nothing.

In a grid too large for the window, hold the pointer near the grid's edge while
you drag and it scrolls to the rows or columns out of view.

### Pulling an edge

An edge with free cells beside it can be pulled like a window's edge. The
pointer turns into a resize arrow there, well into the free cell; nothing else
is drawn. Pull the edge over the free cells and the pane takes them, a cell at a
time, as far as the next pane. Pull it back and the pane gives them up, down to
one cell. A pane spanning several cells gives them back the same way from an
edge against the side of the grid, and a corner between two such edges moves
both at once. The edge lands on the grid line nearest the pointer, the tinted
zone shows the cells the pane will cover, letting go keeps them, and
<kbd>Esc</kbd> cancels.

The top edge's grab area stays outside the pane, so pressing a header always
drags the pane. An edge between two panes is still the divider that
[resizes them](#resizing-panes).

Closing a pane re-packs the rest in reading order, so middle holes close and the
grid shrinks back through square sizes — unless you have hand-grown a pane, which
switches to a gentler reflow that does not disturb your arrangement.

Closing or stashing the pane you are in keeps your place: the grid closes up,
and the pane that moves into that cell takes the keyboard. Close the sixth pane
of a three-wide grid and what was the seventh is selected. If the grid loses a
column or a row, the pane in the same corner takes it instead, so closing the
top-right pane leaves you top right. When nothing moves in because the last
pane went, the one before it does.

## Moving between workspaces

Right-click a terminal or editor header and choose **Move to workspace…**.
Search the other open workspaces, select one with the arrows, and press
<kbd>Enter</kbd>. A running terminal or SSH connection keeps running, and an
editor carries its tabs and unsaved text. The destination window comes
forward with the pane selected.

To trade a running terminal for one in another open window instead, highlight
that workspace and press <kbd>Shift</kbd>+<kbd>Enter</kbd> or click **Swap…**,
then choose its terminal; see
[Swapping terminals between windows](/docs/workspaces/#swapping-terminals-between-windows).

The option is hidden unless another workspace window is open. Browser panes
cannot move between workspaces. Only recent terminal output transfers, and
an editor starts a new undo history; see
[Moving a pane](/docs/workspaces/#moving-a-pane-to-another-workspace) for the
limits and what happens if the destination cannot accept it.

## Resizing panes

<figure class="clip"><video class="clip-video" src="/media/clips/19-grid-columns-resize-maximize.mp4" poster="/media/clips/19-grid-columns-resize-maximize.jpg" width="2560" height="1440" muted loop playsinline preload="none" controls aria-label="Drag a divider, double-click a header to maximize a pane, then switch between Columns and Grid."></video><figcaption>Drag a divider, double-click a header to maximize a pane, then switch between Columns and Grid.</figcaption></figure>

The space between two panes is a handle. Put the pointer on it, the cursor
turns into a resize arrow, and dragging moves that boundary wherever you want
it — the same gesture as dragging a window edge, and the same one every tiling
window manager uses.

Which panes move follows from where the boundary is. **Panes with an edge on
the boundary you are dragging move with it; panes that do not touch it do not
move at all.** With three columns open, resizing the first two leaves the third
exactly where it was.

Where four panes meet, the crossing is a **corner**: grab it and both
boundaries move at once, diagonally, the way an operating system's window
corner does.

A few things fall out of that:

- **Double-click any boundary** — or a corner — to even up the pair it
  separates. It is the "make this sensible again" gesture, scoped to the edge
  you clicked rather than resetting the whole grid.
- **A pane can never be dragged out of existence.** Columns stop at 280px at
  100% interface scale — the floor grows with the scale, to 420px at 150% —
  and rows stop at 240px, so the boundary refuses rather than tearing.
- **Gutters take the keyboard too.** <kbd>Tab</kbd> reaches one, the arrow keys
  move it 24px at a time (96px with <kbd>Shift</kbd>), and <kbd>Enter</kbd>
  evens up the pair it separates.
- **Only the boundary under your pointer lights up** — a thin line on the one
  that would move, and the one you are actually holding is a shade brighter
  still. It waits a moment before appearing, so sweeping the pointer across a
  gutter on the way somewhere else lights nothing; stop on one and the line is
  there immediately. Leaving is never delayed.

The gesture is the reason a [browser pane](/docs/browser-panes/) and a terminal
can share a row honestly: a web page has a natural width and a terminal does
not, so 70/30 is often the right answer and 50/50 never was.

### Putting it back

Two ways, at two scales. **Double-clicking one boundary** levels the pair it
separates. For the whole grid, a small **reset button appears in the title bar**
beside the Grid/Columns switch.

Either way, the panes glide to their new sizes. The button
is only there when there is something to reset — drag a pane off its equal
share and it appears; level the grid again and it goes. That is deliberate on
both counts: a button that spends most of its life doing nothing is furniture,
and one that shows up only when the grid is custom answers "why is this pane
wider than the others?" just by being there. **Reset pane sizes** does the same
from the command palette, or from a shortcut you give it.

### Opening or closing a pane resets the sizes

A hand-tuned layout is tuned around the panes that were in it. So opening a new
pane — or closing, stashing, or restoring one — puts every boundary back to
equal.

Nothing else disturbs them. Swapping, moving, growing, arranging and resizing
the window all leave your proportions exactly as you set them, and a workspace
remembers them across restarts.

A maximized pane and a lone pane have no boundaries to drag, because there is
nothing on the other side of one.

If you would rather the grid simply divided itself evenly, **Settings →
Appearance → Resize panes by dragging** turns the whole thing off: equal shares,
no handles. Your proportions are kept while it is off, so switching back on
returns the layout you had.

## Arranging from the keyboard

Everything the drag can do, without the mouse. Press
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>G</kbd> (**Arrange panes**) to arrange the
focused pane. It is outlined, every cell of the grid carries a number, and a bar
above the status bar says what the keys do next, beside a **Save** button. Each
step lands as soon as you press it:

- **Arrow** toward a free cell grows the pane over it. Press the same arrow
  again and the pane keeps growing until the edge of the grid or another pane
  stops it; the press after that lands it in the next single cell. In a run of
  three cells, a pane in the first goes 1–2, 1–3, 2, 2–3, 3, and the opposite
  arrow walks it back. Save at any step to keep that span. Toward another pane,
  the arrow swaps the two, once a pane that spans several cells in that
  direction has settled into the last of them. It works the same along rows and
  columns.
- **A number** picks a position. Numbers run left to right across each row and
  belong to the grid, not to the panes: in a 3×3 grid the center is always 5 and
  the bottom right always 9. Every cell has one, including free cells and each
  cell of a pane that spans several. Type a number or click it. On another pane,
  the two trade places, whatever their sizes and wherever they are, diagonal
  pairs included. On a free cell, the pane moves there as a single cell. On one
  of its own cells, a pane that spans several settles into that one. Past nine
  cells the numbers have two digits, and you type both.
- **Shift + arrow** moves the pane one cell as it is, or trades places with the
  group of panes beside it.
- <kbd>Tab</kbd> and <kbd>Shift</kbd>+<kbd>Tab</kbd> point at the other panes in
  turn. <kbd>Enter</kbd> swaps with the one pointed at and saves;
  <kbd>Space</kbd> swaps and keeps arranging.
- <kbd>S</kbd> points at the [stash shelf](#stashing) instead, and again points
  back at the grid. The arrows step through the parked panes, and
  <kbd>Enter</kbd> trades the one pointed at for the pane you are arranging,
  which goes onto the shelf in its place.
- <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+arrow (<kbd>⌘</kbd>+<kbd>Shift</kbd>+arrow on
  macOS) picks another pane to arrange.

<kbd>Esc</kbd> or <kbd>Enter</kbd> saves and leaves the mode, and so do
**Save** and the chord again. <kbd>Ctrl</kbd>+<kbd>Z</kbd> undoes one step, and
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> or <kbd>Ctrl</kbd>+<kbd>Y</kbd>
redoes it. <kbd>Ctrl</kbd>+<kbd>A</kbd> abandons the whole arrangement and puts
every pane, every size and the focus back as they were when you started. On
macOS, <kbd>⌘</kbd> replaces <kbd>Ctrl</kbd> in each. Arranging leaves the sizes
you dragged rows and columns to alone, and panes will not grow past the edges of
the grid in any direction.

The mode holds the keyboard while it is on: a key it does not use does nothing,
so nothing you type lands in a shell by accident, and holding a key down does
not repeat it. Any other shortcut saves, leaves the mode and does its usual job,
and so does a click anywhere but the body of a cell or the bar. A step that
cannot happen, such as no room that way or nothing to undo, says so in the bar,
which gives a small shake.

A mouse resting over the grid when the mode opens highlights nothing until it
moves, and using the keys hands the highlight back to them until the mouse
moves again. Once it moves, the cell under the pointer is outlined, and a click
picks it as its number would.

**Settings → Appearance → Show position numbers while arranging** is on by
default. Off hides the numbers for a cleaner grid; the arrows, clicking a cell
and <kbd>Tab</kbd> keep working.

Arranging a maximized pane shows the whole grid while you work, and the pane
fills the grid again when you save with the keys or **Save**. With a single pane
in the grid and others on the shelf, the mode opens pointing at the shelf. The
chord is refused only when no pane is focused, or when the grid holds one pane
and the shelf is empty.

You can also bind **Swap pane left / right / up / down** and **Push pane left /
right / up / down** under **Settings → Shortcuts → Arrange without the mode**;
none has a default shortcut. **Push** does what an arrow does in the mode.
**Swap** trades places with the nearest pane that way, or moves into a free cell
there first; where two panes share that edge, it takes the first in reading
order. Both are refused while a pane is maximized.

## Maximize

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd>, a double-click on a pane header, or
the header's **Maximize** button fills the grid with one pane; the same action
restores the grid. Hidden panes stay alive throughout, and the grid behind a
maximized pane holds still: **Switch between Grid and Columns**,
**Reset pane sizes** and the **Swap pane** and **Push pane** actions are refused
until you restore the grid — the command palette says why — and dragging the
header does nothing. [Arrange mode](#arranging-from-the-keyboard) is the
exception: it shows the grid while you arrange, then maximizes the pane again.

With [pane motion](#pane-motion) on, the pane grows from its cell until it
fills the grid, and Restore shrinks it back into place, with the other panes
fading in around it once it lands.

With only one pane in the grid there is nothing to maximize: the chord is
refused, and a double-click on the header does nothing.

### Moving between panes in fullscreen

Moving focus while maximized carries the maximize with it rather than dropping
back to the grid: each press of a focus shortcut —
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+arrow (<kbd>⌘</kbd>+<kbd>Shift</kbd>+arrow on
macOS) — fills the grid with the next pane in that direction. A small map of
the grid appears in the middle as you go: every pane a cell, the one now
filling the grid in the accent color, and its name underneath. A press with no
pane that way still shows the map, its cell nudging toward that edge, and the
map fades a moment after your last step. **Focus the previous pane** steps back
to the pane you came from.

**Settings → Appearance → Move between panes in fullscreen** is on by default.
Turn it off and a maximized pane stays put: the focus shortcuts do nothing
until you restore the grid.

## Font size

Separate from the above, and per-pane. <kbd>Ctrl</kbd>+<kbd>=</kbd> and
<kbd>Ctrl</kbd>+<kbd>-</kbd> change the focused pane's font size,
<kbd>Ctrl</kbd>+<kbd>0</kbd> resets it, and <kbd>Ctrl</kbd>+wheel — or a trackpad
pinch, which arrives as the same event — changes whichever pane is under the
pointer, editor panes included. An agent's wall of output can be small while
the shell you type in stays comfortable.

A terminal shows the size it landed on for a moment, with the way back:
*15 px · Ctrl+0 resets*.

## The status bar

The thin bar along the bottom of the window is always visible. The pane grid
ends above it, so items appearing or disappearing do not cover your work or
change the space available to panes.

**Workspace** is at the far right, with **Stash** immediately beside it when
panes are parked. **Undo**, for a pane you just closed, and the waiting-pane
list appear as needed, before Stash and Workspace.

At the far left are two icons: **Source Control**, then **Worktrees** when you
have configured [worktree roots](/docs/worktrees/). Point at one, or reach it
with <kbd>Tab</kbd>, and its words slide out beside it: the focused pane's
branch, with how many files have changed and how far it is ahead of or behind
its upstream, or the number of worktrees found. They stay out until the pointer
leaves the pair, so neither icon moves out from under a click. Click one to open
[Source Control](/docs/source-control/) or the Worktrees view. Outside a
repository, the Source Control icon is faint. To keep the branch's name in view,
turn on **Settings → Git → Always show the branch name in the status bar**.

When something fails, a notice appears over the window's bottom right corner,
just above the bar. It says what happened and, in a few words, what to do about
it, such as *The microphone is blocked · Allow it in privacy settings*; hover it
for the whole reason. Other short notices, such as why a dropped file was
refused, appear in the same place. One with nothing to retry, which includes
every dictation error and a failed IDE launch, has a line along its foot that
runs out, and leaves after 8 seconds; hover it to hold it. One that can be tried
again, such as **Settings weren't saved** or *Git Bash didn't start*, has a
**Retry** button and stays until it is dealt with.

The waiting item is a count — **N waiting** — that stays as long as anything
is waiting. Only a pane out of sight counts: one behind another pane's
maximize, or one parked on the shelf. A pane on screen, focused or not, never
does. For a few seconds after a new pane goes quiet, an item joined to
its left names that pane, with **Show**, over a highlight that drains as its time
runs out; click it to jump straight there. The count is hidden when empty unless
you enable **Settings → Agents → Always show it, even when nothing is
waiting**, in which case it reads **0 waiting**. See
[When a pane needs your attention](/docs/agents/#when-a-pane-needs-your-attention)
for notification controls and what makes a pane qualify.

Open the count for the list, which looks and works like the
[stash shelf](#stashing)'s: one row per waiting pane, newest first, with its
kind, its name, its folder and the time it went quiet, and **stashed** beside
the folder when the pane is parked on the shelf. Click a row, or press
<kbd>Enter</kbd> on it, to go to that pane; its **×**, <kbd>Delete</kbd> or a
middle click dismisses it, and with two or more waiting, **Dismiss all** sits at
the foot of the list. A row that leaves fades out where it stood. Leaving the
maximize clears the notices of the panes in the grid, and opening the shelf
clears those of the stashed panes.

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>
(<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> on macOS) jumps to the newest
waiting pane, bringing it back from the shelf or out from behind a maximized
pane if it has to. **Focus the previous pane** takes you back to where you
were; it has no default shortcut, so give it one in **Settings → Shortcuts**
or run it from the command palette.

In a narrow window the workspace item drops its name and keeps its icon. The
branch's name waits for the pointer
there, even with **Always show the branch name in the status bar** on.

## Stashing

<figure class="clip"><video class="clip-video" src="/media/clips/05-stash-agents-while-they-work.mp4" poster="/media/clips/05-stash-agents-while-they-work.jpg" width="2560" height="1440" muted loop playsinline preload="none" controls aria-label="Stash two agent panes while they work, then restore both from the shelf."></video><figcaption>Stash two agent panes while they work, then restore both from the shelf.</figcaption></figure>

A pane can be stashed with <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> or the
header's ↓ button: hidden from the grid while its shell keeps running and its
scrollback survives. This hides a job, it does not stop one. A stashed
[browser pane](/docs/browser-panes/) is the same bargain — the page stays
loaded, and restoring it returns the same scroll position — and a stashed
[editor](/docs/editor/) keeps its tabs and any unsaved edits in them.

Stashed panes collect behind a count in the status bar, immediately to the left
of Workspace. With [pane motion](#pane-motion) on, a stashed pane flies down
into the count, which bumps as it lands, and a restored one rises back out of
it into its cell.

Click the stash count — or reach it with <kbd>Tab</kbd> and press
<kbd>Enter</kbd>, or press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>O</kbd> from
anywhere — to open the shelf in the window's bottom-right corner: a list with
one row per parked pane. A row says what the pane is, with a mark for its kind
and the name its header shows, and where it is: a terminal's whole folder, a
page's address, the file an editor has open, an SSH pane's host. A name or
place too long for its row ends in an ellipsis, and the highlighted row scrolls
it to its end and back so all of it can be read — here and in the status bar's
undo and waiting lists. With reduced motion in your system settings, the
highlighted row wraps instead.

- **Click a row**, or press <kbd>Enter</kbd> on it, to restore that pane into
  the first free slot. The list closes so you can watch it land.
- **Close a pane without restoring it** with the row's **×**, a middle click on
  the row, or <kbd>Delete</kbd> (<kbd>Backspace</kbd> too, while the list has no
  filter). The row slides out and the list stays open, so you can close
  several in a row.
- **Restore all** and **Close all** sit at the foot of the list whenever more
  than one pane is parked, and on the count's right-click menu (or
  <kbd>Shift</kbd>+<kbd>F10</kbd> with the count focused). Restore asks first
  only when the panes in the grid plus the ones on the shelf would exceed
  nine. Close always asks, with a list of what happens to each kind under your
  Undo close setting — terminals that can come back, or end for good; browser
  panes that close for good; an editor with unsaved changes asking first — and
  the count in its button. Both are in the command palette too, as **Restore
  all stashed panes** and **Close all stashed panes**, with no default
  shortcut.

A parked pane that went quiet while you were elsewhere moves to the top under
**Waiting on you**, with the time it went quiet, and its row glows in the
attention color. The rest follow under **Stashed**, most recently stashed
first.

The list takes the keyboard while it is open. <kbd>↑</kbd> and <kbd>↓</kbd>
move through the rows and the foot and wrap around, <kbd>Home</kbd> and
<kbd>End</kbd> go to either end, and <kbd>Esc</kbd> puts the list away and
hands the keyboard back to your pane. Nothing you type reaches a shell while
the list is open, and any other shortcut puts the list away first and then does
its job. Opened from the keyboard, the list starts on its first row. Opened
with a click, nothing is selected until you press an arrow or point at a row,
and pointing and the arrows move the same single selection.

Past eight parked panes a filter box appears above the rows, and every opening
starts on the first row. The filter is one more stop in the loop: <kbd>↑</kbd>
from the first row reaches it, and <kbd>↑</kbd> again continues from the
bottom, so holding an arrow cycles through everything. Start typing on any row
to filter by name or place; <kbd>Enter</kbd> in the filter moves to the first
match, and <kbd>Enter</kbd> again restores it.

When the last stashed pane is restored or closed, the stash count disappears.
The status bar itself stays in place.

## Undoing a close

Closing a terminal removes its pane immediately, but the **shell underneath keeps
running** during the undo window. **Undo** in the status bar restores the
most recently closed terminal in one click, and names the pane it will bring
back; the closed-pane count opens the full list. A closed agent keeps its own
icon there until its time is up. These controls appear before
Stash and Workspace, keeping that pair together at the far right.

A highlight behind the pane's name drains to show how long that shell will
remain available, and **Undo** stays in the same spot while you close one pane
after another. The list looks and works like the [stash shelf](#stashing)'s,
newest first: each row has the pane's kind, its name, its folder and the
seconds it has left, with the same highlight draining behind it. Click a
row, or press <kbd>Enter</kbd> on it, to bring that terminal back; its **×**,
<kbd>Delete</kbd> or a middle click closes it now. With two or more closed,
**Restore all** and **Close all now** sit at the foot of the list. A row that
leaves — restored, closed or out of time — fades out where it stood.
**Show recently closed panes** opens the list with the keyboard on its first
row, from the command palette or a shortcut you give it.

Restoring one re-adopts that shell with its program still going and its recent
output replayed, including whatever it printed while it was gone. If no pane
has been opened, closed or stashed since, the grid goes back exactly as it was
at the close, with the restored pane in its old place; otherwise it takes a
free cell like a new pane. With [pane motion](#pane-motion) on, a closed pane
fades from its place and a restored one settles into its cell.

Only when its timer runs out is the shell actually killed; opening the list
does not extend that deadline. Closing the window or quitting TermHQ ends any
shell still counting down, rather than leaving it running where nothing can
reach it.

A shell that ends by itself is never parked; there is nothing to restore. Nor is
a [browser pane](/docs/browser-panes/): closing one is final, because the undo
window exists to hold a shell that is still running and a page has nothing left
running to hold.

An [editor pane](/docs/editor/) has its own protection instead of an undo
window — closing one with unsaved work asks about each file first.

The behavior is configurable in **Settings → General**:

- how long the undo window lasts, in seconds (default 5)
- whether closing with the pane's **×** button also offers undo, or only the
  keyboard shortcut does
- whether the feature is on at all

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> — **Restore last closed terminal**
— undoes without reaching for the mouse, the same restore as **Undo** in the
status bar.

## Ultra focus

Some terminal programs want chords TermHQ also uses. Ultra focus
(<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>U</kbd>) hands *every* keystroke to the
terminal, turning off TermHQ's own shortcuts so a TUI gets them unmodified. See
[Keyboard shortcuts](/docs/keyboard-shortcuts/) for exactly what it does and does
not take.

Because a mode that swallows the keyboard could trap you, the chord that turns it
on always turns it off, and a badge appears in the title bar that can be clicked
to leave.
