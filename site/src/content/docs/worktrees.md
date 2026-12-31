---
title: "Worktrees"
metaTitle: "Git worktrees for coding agents — TermHQ"
weight: 67
description: "Keep several checkouts organized, open a terminal or agent in the right one, and track worktrees across repositories."
---

A Git worktree is another working folder for the same repository. It lets you
keep one branch open while another branch — or another coding agent — works in
parallel, without switching the files underneath either task.

TermHQ gives you two views of them:

- The **Worktrees** section of the sidebar's **Git** panel manages worktrees for
  the repository in the sidebar's folder, which follows the pane you are
  focused on. A browser or [SSH pane](/docs/ssh/) has no local folder, so the
  panel does not follow one.
- The **Worktrees** item in the status bar shows checkouts across every folder
  you chose to track, no matter which pane is focused.

## Track worktrees across repositories

While no folder is tracked yet, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>
(<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> on macOS), or **Worktrees** in the
command palette, opens a card that asks **Where do you keep your
repositories?** It lists your favorite folders that hold checkouts, each with
how many it holds, and **Add a folder…** picks any other folder with the system
dialog. Select the folders you want and choose **Track** — the button counts
them, as in **Track 2 folders**. TermHQ saves them as your worktree roots, scans
them, and the card grows into the full list. **Not now** or <kbd>Esc</kbd>
closes it without saving anything. With nothing to suggest, it offers one large
**Choose a folder** button instead. A long folder path keeps its start and its
own name; hover or focus it to see it whole.

The card works from the keyboard alone, and its footer shows how:

- <kbd>↑</kbd> and <kbd>↓</kbd> walk the folders and carry on to the buttons;
  <kbd>←</kbd> and <kbd>→</kbd> walk the buttons.
- <kbd>Ctrl</kbd>+<kbd>↓</kbd> (<kbd>⌘</kbd>+<kbd>↓</kbd> on macOS) jumps from
  the list to the buttons, and <kbd>Ctrl</kbd>+<kbd>↑</kbd> jumps back.
  <kbd>Home</kbd> and <kbd>End</kbd> go to the first and last folder.
- <kbd>Enter</kbd> or <kbd>Space</kbd> checks a folder.
  <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd>) tracks the
  checked ones.
- <kbd>Esc</kbd> is **Not now**.

You can also set the folders yourself: open **Settings → Git → Worktree roots**
and add the folders that contain your repositories or worktrees. Type a path,
or use **Choose folder…** to pick one with the system dialog. A folder that
cannot be read is refused when you add it, with the reason.

As soon as at least one root is set, a **Worktrees** icon appears at the left of
the status bar, after Source Control's. Point at it and the number of checkouts
found slides out; click it to open the view. No root means no scan and no
status-bar item.

The scan looks for Git checkouts up to two levels beneath each root, which
covers both common arrangements:

```text
root/project
root/project/worktree
```

It does not crawl the rest of your machine. If one checkout belongs to a
repository whose primary folder sits outside your chosen roots, TermHQ includes
that folder in the repository's card and labels it **Outside roots** rather than
searching beyond the roots.

## Reading the Worktrees view

Click the status-bar item to open the full list. Its header sums it up — "5
repositories · 12 checkouts" — beside a search field, **New worktree**,
**Refresh**, the gear and the close button.

The view opens on the checkout you are working in. When the focused pane's
folder is inside one of your checkouts, that checkout is selected, tagged
**Here**, and its details are already open beside the list; when checkouts sit
inside one another, the deepest one wins. Otherwise the first checkout is
selected.

To find a checkout, just type a repository, branch or folder name, or press
<kbd>Ctrl</kbd>+<kbd>F</kbd> (<kbd>⌘</kbd>+<kbd>F</kbd> on macOS) to go to
the **Find checkouts** field. The list narrows as you type, and a folded card
opens while it holds a match. <kbd>↓</kbd> moves from the field into the
results. <kbd>Esc</kbd> clears the search, and your folded cards fold again.
When nothing matches, **Clear filter** brings the whole list back.

Each repository is a card: its primary checkout on top with a home mark, and
its linked worktrees beneath it. Every card is open by default. Fold one by
clicking its header, with <kbd>Enter</kbd> on the header, or with
<kbd>←</kbd>; <kbd>→</kbd> opens it again. The folded state is remembered until
that TermHQ window closes.

Each row shows:

- a mark for what it is: a home for the primary checkout, and for a linked
  worktree a branch, a lock when it is locked, or a commit when its HEAD is
  detached
- the branch, or a detached-head label, with the folder path beneath it
- its status: **Changed** when the checkout has uncommitted changes, **Clean**
  when it has none, or **Missing** when its folder is gone
- tags for what else is true: **Here**, **Primary**, **Detached**, **Locked**,
  or **Outside roots**

Long names stay inside the window, and the list never scrolls sideways. A
branch that does not fit ends in an ellipsis. A path gives way from its start,
keeping its drive and its own folder name. While the list has the keyboard, the
selected row scrolls a cut branch or path to its end and back so you can read it
(with reduced motion it stays cut). Hover a row to see the whole branch and
path.

After the view opens, TermHQ checks the worktrees one at a time. A row reads
**Checking…** until its turn comes, so a long list can become useful
immediately instead of making you wait for every folder.

A plain clone is the **primary checkout**, at the top of its card, and folders
created with `git worktree` are **linked worktrees**. “Primary” describes its
role in Git; it does not assume the branch is named `main`.

The details beside the list follow the selection. For a checkout they show:

- the full folder path (a long one wraps between folders, never inside a name)
- **Status** — an operation in progress first, then conflicts, changed and
  staged files. Open it to see the files themselves, up to eight in each group.
- **Upstream** — the branch it tracks and how far apart they are (such as "2 to
  push, 1 to pull")
- **Stashes**, when the repository has any
- **Recent commits** — the last three, the first marked HEAD, each with its
  author and age

Every action is there as a button too, starting with **Open terminal here**.
Select a repository's header instead and the details sum up the repository:
its primary checkout's branch and folder, how many linked worktrees it has, and
**New worktree…**.

<kbd>↑</kbd> and <kbd>↓</kbd> walk the list and the details follow it.
<kbd>←</kbd>, or the arrow at the details' top right, hides them, and
<kbd>→</kbd> or a click on a checkout brings them back. With the details
hidden, <kbd>←</kbd> folds the current repository and <kbd>→</kbd> opens it.

## Open the right terminal or agent

<figure class="clip"><video class="clip-video" src="/media/clips/20-open-a-worktree-with-the-mouse.mp4" poster="/media/clips/20-open-a-worktree-with-the-mouse.jpg" width="1280" height="720" muted loop playsinline preload="none" controls aria-label="Opening a worktree in PowerShell from the Worktrees view."></video><figcaption>Opening a worktree in PowerShell from the Worktrees view.</figcaption></figure>

Double-click a checkout, select it and press <kbd>Enter</kbd>, or choose **Open
terminal here** in its details to open your default shell there. If TermHQ
already opened a terminal for that checkout, the same action focuses it instead
of creating another one.

Open the row menu with **⋯**, right-click, or <kbd>Shift</kbd>+<kbd>F10</kbd> to:

- choose a different installed shell
- open the folder in your IDE or file manager
- copy its path
- remove a linked worktree

To start an agent there, open the row menu and **right-click an “Open in
&lt;shell&gt;” row**, or click the chevron at its edge. Pick one of the installed
agents from the flyout. TermHQ opens that shell in the checkout and starts the
agent in it. In the details, the arrow beside **Open terminal here** opens the
same list of shells.

Every removal asks first, and says what it means: the worktree's folder is
deleted, while the branch and its commits stay. It also names the files Git
ignores that go with the folder, such as `.env`, and any program still running
there. Answer **Keep it** or **Remove
worktree**. On Windows, a worktree a program is using isn't removed at all until
you close that program, so it is never left half deleted. A checkout with uncommitted changes gets a second, separate
question, because those changes would be lost — **Force remove** is the only way
past it. The primary checkout is never offered for removal here. A locked
worktree's **Remove worktree…** is off, because Git keeps a locked worktree
until it is unlocked (`git worktree unlock` in a terminal).

A worktree whose folder is already gone reads **Missing**, with its path struck
through. Instead of removal, its menu and its details offer **Prune missing
worktrees**, which drops Git's entry for it — and for any other worktree of
that repository whose folder is gone. Nothing on disk changes.

## Create a worktree

Choose **New worktree** in the view's header, or press
<kbd>Ctrl</kbd>+<kbd>N</kbd> (<kbd>⌘</kbd>+<kbd>N</kbd> on macOS), to make one
in the repository you have selected — a checkout or the card's header, found
by searching if you like. A card header's menu (right-click it, or select it
and press <kbd>Shift</kbd>+<kbd>F10</kbd>) and its details offer **New
worktree…** too. The form takes the place of the details:

- **Branch** — the new branch's name. A name that is already one of your local
  branches checks that branch out as it is, and one that only a remote has
  becomes a local branch that tracks it.
- **Folder** — fills in as you type the branch: beside the repository's other
  worktrees, named after the repository and the branch, such as
  `myapp-feature-login`. Edit it and it stays as you typed it; clear it and it
  follows the branch again.
- **Start from** — the branch to start from, at first the one the primary
  checkout is on. Its list searches your local and remote branches.
- **Copy** — the files Git ignores that the new worktree will be given, such as
  `.env`. Shown when there are any.
- **Setup command** — optional, such as `npm ci`.

The last two are explained in
[A worktree that starts ready](#a-worktree-that-starts-ready).

The line under the form says what **Create worktree** will do, or why it cannot
yet: a name Git would refuse, a branch already checked out in another worktree,
or a folder a checkout already holds. The suggested folder and these checks
take in every checkout of the repository, including any a search is hiding. If
Git itself refuses, its reason takes that line. <kbd>Tab</kbd> moves between
fields, <kbd>Enter</kbd> creates the worktree and <kbd>Esc</kbd> cancels. The
search clears, the new worktree appears selected in its card, and the note
that confirms it offers **Open terminal**.

### A worktree that starts ready

Git leaves the files it ignores behind, so a new worktree would normally have no
`.env` and nothing installed. TermHQ takes care of both:

- **Local files.** Every `.env` and `.env.*` file that Git ignores is copied in.
  To choose the files yourself, add a `.worktreeinclude` file at the top of the
  repository, written like a `.gitignore`: the ignored files it matches are
  copied instead. Nothing already in the new worktree is replaced. Hover the
  checkbox to see the files, or uncheck it to go without. **Settings → Git →
  Copy local files into a new worktree** sets how it starts.
- **Setup command.** What you type runs in the new worktree's own terminal, which
  opens for it. TermHQ remembers the command for that repository, on this
  computer; clear the field to forget it. It never takes a command from the
  repository itself.

If a file couldn't be copied, the note says which, and **Run setup** waits for
you instead of running on its own.

## Refresh and change the roots

The view refreshes when it opens, when your roots change, when TermHQ creates,
removes or prunes a worktree, and when you return to the app, at most once every
two minutes. Use **Refresh**, or press <kbd>Ctrl</kbd>+<kbd>R</kbd>
(<kbd>⌘</kbd>+<kbd>R</kbd> on macOS) anywhere in the view, when you want an
immediate scan, as often as you like. While a refresh runs, the status bar
keeps the last count in place and turns its Worktrees mark into a spinning
refresh symbol, and the view keeps the selected checkout and its details in
place, following it if the rows around it move.

The gear in the Worktrees header opens **Settings → Git → Worktree roots**
directly. Removing a root there asks **Remove?** first, and only stops tracking
it; nothing on disk is changed. A root that has moved or disappeared stays in
the list: the status-bar item turns to a warning, and the Worktrees view names
the root it could not read, so you can repair it or choose **Stop tracking**,
which takes it off the roots.

## When git cannot read a checkout

A checkout git refuses to read, because another user account owns it, its
folder is gone, or there is no permission, does not fill the view with errors.
The scan folds them into one tinted line above the list, with a count. Open the
line with its chevron to see each folder with the reason in plain words, the
fix for git's ownership refusal (`safe.directory`) stated once, and git's own
messages below.

The line's **×** dismisses it until the folders it lists change. The header's
"N not read" brings it back.

**Stop scanning these** leaves those checkouts out of every scan from then on.
TermHQ skips them without running git, so they cost nothing and warn no more.
**Settings → Git → Worktree roots** lists them under **Not scanned**, each with
**Scan again**.

Press <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>, or choose **Worktrees** from
the command palette, to open the view without the pointer. On macOS, use
<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>. The view's footer lists the keys it
answers to.

An editor pane keeps that chord for **Reopen closed tab** while the editor is
focused. Click the status-bar item, focus another pane, or turn off **Settings →
Editor → Editing shortcuts stay in the editor** when you want the Worktrees
view instead.

## Repository worktrees in the Git panel

For the repository you are already reviewing, open the **Worktrees** section in
the Git panel's **Changes** view. You can create a sibling checkout on a new
branch, open a terminal in an existing one, or remove a linked worktree without
leaving the panel — with the same local files and setup command, and the same
questions before a removal.

The global tracker is a view across repositories; it does not replace this
repository-specific section.

## What the tracker does not infer

The list tells you where checkouts exist and whether they have changes. It does
not claim that an agent is running in a checkout. A terminal TermHQ opened from
the list can be focused again, but the app does not inspect processes and guess
which tool may be working there.
