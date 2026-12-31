---
title: "Source control"
metaTitle: "Git staging, commits and history — TermHQ"
weight: 65
description: "Review, stage and commit changes, browse history, manage branches, sync, resolve conflicts, and work with stashes and worktrees."
---

Open the **Git** tab in the sidebar — or run "Git: Open the Git panel" from the
command palette — to work with the repository belonging to the pane you are
focused on. **Files** and **Git** share one folder, shown as a path at the top
of the sidebar, and it follows the focused pane: move to a pane in another
project and both tabs move with you. The tab counts the files that changed, and
the number rolls from one repository's to the next as you change panes;
while files are conflicted, a badge with their count takes its place
(**Settings → Git → Conflict count on the Source Control tab** turns the badge
off).

To look at another repository without focusing a pane in it, browse there from
the path: click a parent folder, click the current folder to type a full path
(<kbd>Enter</kbd> opens it, <kbd>Esc</kbd> cancels), or use the folder button
to choose one. To copy the path, right-click any part of it, or the empty
space after it, and choose **Copy path**. The Git panel, its tab's count and
the palette's Git actions all move to the folder you browse to, and the
tooltip of the pin at the end of the path, which normally names the pane the
sidebar follows, reads **Browsing folders**. A **Follow** button appears
beside the pin and returns to the focused pane's folder, as focusing another
pane or changing directory in the focused one also does.

A browser pane or an [SSH pane](/docs/ssh/) has no local folder, so the panel
does not follow one: while it has focus, the sidebar stays on the folder it
was showing. The pin at the end of the path holds Files and Git on the current
folder whatever you focus. It is drawn in outline while the sidebar follows
the focused pane and filled once pinned, and its tooltip reads **Pinned**
until you click it again.

At the top of the panel, one row holds the branch, the sync controls and the
**History** button. The path above the tabs names the folder, and the branch's
tooltip names the repository. Under that row:

- The panel itself is the working view: the commit box, changed files,
  staging and conflicts.
- **History** opens the commit graph and its search and file-history tools.
- A strip at the bottom of the panel opens the repository's stashes and
  worktrees.

The refresh button at the end of that strip reads the repository again right
away instead of waiting for the next check.

## Review and stage changes

<figure class="clip"><video class="clip-video" src="/media/clips/16-review-the-diff.mp4" poster="/media/clips/16-review-the-diff.jpg" width="2560" height="1440" muted loop playsinline preload="none" controls aria-label="Move to the next change in a Git diff and switch from side-by-side to stacked view."></video><figcaption>Move to the next change in a Git diff and switch from side-by-side to stacked view.</figcaption></figure>

Files are grouped as **Merge Changes**, **Staged Changes**, and **Changes**;
click a group's header to fold it. A partly staged file appears in both staged
and unstaged groups, so the panel never hides the part you have not committed
yet — its staged row carries a half-filled circle to say so.

Each row shows the file's status letter, its icon and its name, with its folder
dimmed after it. The row's actions appear as icons when you hover or focus it:
open the file, discard, stage or unstage. Right-click any row for the full set —
**Open the diff**, **Open the file**, **Stage** or **Unstage**, **Discard
changes…**, **File history**, **Copy path**, and **Reveal in File Explorer**
(**Reveal in Finder** on macOS). Hover or focus a group's header for its bulk
actions, drawn as icons: stage all, unstage all and discard all, with stash
beside them on **Changes**.

The file list takes a single Tab stop: the arrow keys, <kbd>Home</kbd> and
<kbd>End</kbd> walk its rows, and <kbd>Enter</kbd> opens the one you are on. A
group with more than 300 files shows the first 300 and a **Show all** button
with the count. A submodule is a repository rather than a file, so clicking it
opens a terminal inside it instead of a diff.

A discard confirmation tells you what the file will return to. Untracked files
go to the operating system's recycle bin or trash rather than disappearing
permanently.

Click a file to open its diff. The header shows the file's icon, its name with
the lines it gained and lost, and under it the folder and what is compared. The
diff opens on its first change, already compared and in color; step through the
rest with the arrows either side of **Change 1 of 7**, or with the keys listed
at the foot of the popup, the same as VS Code's. The change you are on has a bar
down its margin, and putting the caret in a change selects it. From an unstaged
diff, click a change's plus in the gutter — or **Stage change** — to stage just
that hunk; from a staged diff, its minus or **Unstage change** unstages it.
Stage the last change and the popup says **All staged**, with **Next file** to
move on. The header's buttons also stage or unstage the whole file, discard its
changes (asking first), switch between side by side and one column, fold the
unchanged lines, open the file in an editor pane, and step to the previous or
next file in the group (**File 2 of 9**). **Settings → Git → Diff layout** and
**Fold unchanged lines in a diff** choose how a diff opens. A change in
whitespace alone is a change. If the file changed after the diff opened, TermHQ
refreshes instead of applying an action to stale content.

Git sometimes lists a file as modified when its text is the same as what is
staged: only its line endings, its permissions or its timestamp changed. Its
diff says **No changes in the text** and why, and staging the file takes it off
the list.

Binary files and files too large to preview are labeled rather than shown as
garbled text. New files appear as additions, and deleted files can be staged as
a whole.

## Comment on a diff

When an agent's change isn't what you wanted, say so on the lines themselves:

1. Select lines in a diff, on either side, and choose **Comment**, or press
   <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd> on macOS). With
   nothing selected, the comment is on the caret's line.
2. Write what should change and choose **Add comment**. Do the same in as many
   files as you like: the comments gather under the diff, and picking one shows
   its lines again.
3. Choose the agent and press **Send comments**. They go into its prompt as one
   message, each with its file, its line numbers, the lines and what you wrote.
   Read it there and press <kbd>Enter</kbd> yourself; TermHQ never does.

Agents working in this repository come first in the list. An agent that is
waiting for an answer can't be sent to, because your text would become the
answer. **Copy** takes the same message anywhere else. Comments work in diffs
opened from History too, and stay until you send them, remove them or quit
TermHQ.

## Commit what you staged

The commit box is one line: the message field, with the commit button and its
menu arrow at the end. The button, a check mark with the number of staged
changes, records exactly what is in **Staged Changes**.
<kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd> on macOS),
named in the button's tooltip, commits from the message box without reaching
for the pointer. The box grows with your message, up to eight lines. A message
you have started is still there if you close the sidebar and open it again.

While a commit runs — your hooks, a signing prompt — the button spins and the
box is read-only, so the same commit cannot start twice. A finished commit
shows as a brief note rather than a banner.

If the repository cannot be committed, the reason prints under the box once
you have written a message — for example, nothing is staged, conflicts remain,
or an operation is in progress. Before that, the disabled button's tooltip
says why. Beside "nothing staged", **Stage all and commit** does both at once.
The menu arrow beside the button also offers, each with its icon:

- **Commit all** (stages everything first) — stages every change, untracked
  files included, then commits it.
- **Amend last commit** — switches the box to amending, marked by a chip above
  it. An empty box gets the last commit's message, and a note warns that a
  commit you already pushed will need a force push. The chip's **×** returns to
  a normal commit and brings back the draft you had before.
- **Undo last commit** — asks first, then removes the latest commit while
  leaving all of its changes staged. Your files are not lost; the commit's
  message returns to an empty box, and a draft you were writing is kept.

## Browse history

Click **History** in the panel's header to open the repository's commit graph
over the panes, on its newest commit. The button stays pressed while History is
open, and <kbd>Esc</kbd> walks back. Each row shows its
branches and tags — two at most, then a count such as **+2** — its author with
their picture, the message, and a relative time. The header counts what is
loaded, such as "100+ commits" while there is more to scroll to. The arrow keys
move between commits, and <kbd>Home</kbd> and <kbd>End</kbd> jump to the ends of
what is loaded.

History rises into place with the rest of the window dimmed and softened behind
it, and fades as it closes; a diff opened from the Git panel does the same. **Settings → Appearance →
Backdrop blur** and **Backdrop darkness** set how much the window behind
changes. With **Settings → Appearance → Animate panes** off, or reduced motion
in your system settings, they simply appear.

Select a commit for its full message — selectable, so you can copy from it —
and its changed files, the first 300 of them in a very large commit with a button
for the rest. Then open any file to compare that version with its parent. The
diff opens inside History's own card, under the same backdrop: the commits slide
away and the diff comes in. The back arrow, its X, <kbd>Esc</kbd> or a click
outside brings History back as you left it, with its commit, scroll and search.
The diff opens on its first change, the arrows either side of **Change 1 of 7**
step through the rest, and those either side of **File 2 of 9** step through
the commit's files. Its open button opens the file as it is in your working
tree today, not that commit's version.

Committer pictures come from GitHub for noreply addresses and from Gravatar
otherwise, cached after the first fetch; **Settings → Git → Committer pictures
in History** turns the lookups off and shows initials instead.

Search accepts message text, `author:name`, or a commit ID. The graph is a
snapshot, so new commits never shift the history you are reading; if HEAD moves
while it is open, a banner says so. **Refresh** reads the graph again from the
current tip.

To read another branch's history without switching to it, click the branch
beside History's title. It opens a searchable list of your **Local** and
**Remote** branches, for looking only: nothing in it creates, renames or
deletes a branch. Pick one and History lists that branch's commits, and search
walks that branch too. Nothing is checked out: a **back to** link, such as
**back to main**, returns to the branch you are on, and History always opens
there. <kbd>Esc</kbd> closes the list before it closes History.

A selected commit has three buttons. **Copy id** copies its full ID. **New
branch…** creates a branch at that commit and switches to it. The third has the
name and mark of the site your remote is on, such as **GitHub**, and opens the
commit's page in a [browser pane](/docs/browser-panes/). TermHQ knows GitHub,
GitLab, Bitbucket, Azure DevOps, Codeberg and Gitea, and a company's own GitHub,
GitLab or Gitea when its address says which it is. For any other site there is no
button, because the link would be a guess.
**File history** follows a file through renames and shows the path it had at
each commit. Open it from a changed file's right-click menu here, or from any
file's right-click menu in the Files panel.

## Branches and syncing

Click the branch at the start of the header for a searchable picker, with **Local** and
**Remote** branches in sections of their own and the most recently committed
first by default (**Settings → Git → Branch order**). Each row shows its last
commit's subject, and the branch you are on is badged **current**. From it you
can:

- switch to a local or remote branch
- create a branch by typing a new name
- rename or delete a local branch
- see when a tracked upstream branch is gone

Deleting a branch asks first, and a branch that is not fully merged asks a
second, explicit time. If uncommitted changes block a switch, the message that
says so offers **Stash and switch**: it stashes them, untracked files too,
switches, and leaves the stash in the list.

**Pull** and **Push** follow the branch in the header, each with the number of
commits it would move — those you are behind and those you are ahead — when
there is something to pull or push. **Fetch** comes after them, and each of
the three spins while it runs. The counts are only as fresh as the
last fetch, so their tooltips say when that was — and **Pull** stays enabled even
when the last count said there was nothing to pull. **Push** is disabled when
there is nothing to push. A branch without
an upstream offers **Publish** in place of pull and push, and it spins while it
works too. A brand-new repository shows no **Publish** until its first commit,
since before then there is nothing to push. TermHQ follows
your Git configuration when choosing a remote, and when several remotes leave
no clear choice, it says so rather than guessing.

Pull is fast-forward-only by default, so a diverged branch stops instead of
creating a surprise merge. The message says that your branch and its upstream
have both moved, and offers **Pull with rebase**, which replays your commits on
top of theirs. To make rebase or merge what Pull always does, choose it in
**Settings → Git → Pull style**. A rejected push offers **Pull with rebase**
too, beside **Force push…**. A force push is available only with a protective
lease: if someone else updated the remote after the version you confirmed, the
push stops rather than overwriting their work, and the message says that
nothing was overwritten.

## Resolve conflicts

An in-progress merge, rebase, cherry-pick, or revert gets a banner that says
what is happening and how many files still need a decision. **Continue**,
**Skip** where supported, and **Abort** are available in the same place; Abort
confirms what it will discard.

Select a file under **Merge Changes** to open it in an editor pane. Each conflict
block offers **Accept Current**, **Accept Incoming**, or **Accept Both**, and you
can edit the result normally. When it is done, **Mark resolved** on its row
stages it — asking first if conflict markers are still in the file. The labels
stay tied to Git's own sides during a rebase, where “current” and “incoming” are
easy to read backwards.

You can also compare the two sides of a conflict, or use **Copy AI prompt**,
the copy icon that appears when you hover or focus the Merge Changes header.
That copies a concise briefing — affected files, which side is which, and the
instruction to resolve and stage without committing — ready for whichever AI
you trust.

## Stashes

Stash your working changes with the stash icon on the **Changes** header — it
appears beside discard all and stage all when you hover or focus the header —
or with "Git: Stash Changes" in the command palette. The message is optional,
and the **untracked** box starts checked, so files Git is not tracking yet go
into the stash too.

Once the repository has a stash, the strip at the bottom of the panel shows a
button that counts them, such as **2 stashes**. Click it to open the list over
the changes; <kbd>Esc</kbd> or a click elsewhere closes it. Expand a stash to
review its files,
untracked ones included, and open their diffs, then apply, pop, or drop it. Each
action works on exactly the stash you picked: if the list changed since it was
shown, TermHQ reads it again and asks you to try once more instead of touching a
different stash. Dropping confirms first because those changes may exist nowhere
else.

## Worktrees

The **Worktrees** button in the strip at the bottom of the panel, which reads
**3 worktrees**, for example, when the repository has more than one, opens the
list of the repository's working folders over the changes; <kbd>Esc</kbd> or a
click elsewhere closes it. **add
worktree…** creates one on a new branch: type the branch name and the folder
beside it fills in to match, until you edit the folder yourself. The form says which
local files it will copy and which setup command it will run
([A worktree that starts ready](/docs/worktrees/#a-worktree-that-starts-ready)).
<kbd>Enter</kbd> creates it, and the button reads **Creating…** while Git works. Every other
checkout has a button that opens a terminal there. Removing a linked worktree
asks first — its folder is deleted, with the files Git ignores in it, while the
branch and its commits stay — and one with uncommitted changes asks a second time, with **Force remove**, because
those changes would be lost.

For a view across several repositories, press
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd>
(<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>T</kbd> on macOS) and choose the folders to
track, or add them under **Settings → Git → Worktree roots**. A **Worktrees**
item then appears in the status bar. Its view gives each repository a card,
opens on the checkout you are working in with its status and recent commits
beside the list, finds any checkout as you type, puts a terminal, agent, IDE,
or file-manager action on every checkout, and makes new worktrees in place.
See the complete [Worktrees guide](/docs/worktrees/).

## Command palette and errors

The command palette has the panel's actions by name, each starting with "Git:"
— open the Git panel or History, view a file's history, commit, stage or
unstage everything, fetch, pull, push, switch branch, stash, and refresh. The
palette's **Git** scope lists them, along with **Worktrees**. None has a
keyboard shortcut by default, so they take no keys away from your shells.
**Git: Commit**, **Git: Switch Branch** and **Git: Stash Changes** leave the
keyboard in the panel — in the message box, the branch picker or the stash
form — so you can type right away. An action runs once, when you ask for it:
one that can't run then is dropped rather than left to run later.

When Git refuses an action, the message appears beneath the panel's header
with a plain-language summary and suggested next step, and its text can be
selected and copied. Expand it when you need Git's complete response. Background
fetch failures stay quiet while their ahead/behind counts are marked **stale**,
so going offline does not produce a new warning every few minutes.

Git's most common refusals are put in plain words. When a pull, or applying a
stash, stops on conflicts, the message names the files and points you to
**Merge Changes**. When a leftover `index.lock` file is in the way, it says
another Git process is using the repository, and names the lock. When a remote
can't be reached, it says why: the remote refused your SSH key, there is no
repository at its address, or its host name doesn't resolve.

A message stays with the repository its action ran in. If the panel has
followed you to another repository by the time it arrives, the message names
the repository it came from, and its buttons — **Pull with rebase**, **Force
push…**, **Stash and switch** — act there, never in the repository on screen.

TermHQ uses the `git` already on your `PATH`, along with your configuration and
credential helpers. A repository inside a WSL distribution — a WSL terminal in
`/home/…`, which reports a `\\wsl.localhost\…` folder — runs that
distribution's own git instead, so the distribution needs git installed; see
[Troubleshooting](/docs/troubleshooting/#source-control-says-git-isnt-installed-in-a-wsl-distribution).
A WSL terminal in `/mnt/c/…` reports a Windows drive path and keeps using
Windows git.

## When there is no repository to show

- With no folder at all, the panel asks you to focus a terminal or choose a
  folder above.
- A first read that takes a moment shows a thin progress line, then **Reading
  repository…**; a quick one shows nothing at all.
- If the first read of a folder fails — Git missing or too old, a permissions
  problem — the panel says **Source Control can't read this folder**, gives the
  reason, and offers **Retry**. When the cause looks like a missing or old Git,
  it adds that Source Control needs git 2.23 or newer.
- Outside a repository, the panel says **No repository here**, names the
  folder, and offers **Initialize repository…**, which runs `git init` there
  after asking. The question starts on **Cancel**, so a click by mistake
  followed by <kbd>Enter</kbd> changes nothing.
- A bare repository is named as one: the panel says it has no working tree to
  show.
- A clean working tree shows a check mark, **No changes** and **The working
  tree is clean.**, centered, with a **View history** link and no empty
  Changes header.

## Elsewhere in the app

- The Source Control icon is first in the status bar. Point at it, or reach it
  with <kbd>Tab</kbd>, and the branch slides out: the focused pane's, or while
  the sidebar is open, the one of the repository the Git panel is showing.
  Beside it, a dot in your theme's color counts changed files, and
  the push and pull arrows count commits ahead of and behind the upstream;
  the tooltip has the counts in words. Click it to open the Git panel.
  **Settings → Git → Counts beside the branch in the status bar** turns the
  counts off and keeps the branch, and **Always show the branch name in the
  status bar** keeps the name in view.
- Switching between the Files and Git tabs keeps the folder, your commit
  message, amend mode, and a push, pull or commit that is still running.
- A file's right-click menu in the Files panel has **File history**, which opens
  that file's history here.
- Inside a repository, the Files tree tints and letters changed files — see
  [The editor](/docs/editor/#the-files-panel-while-you-edit).
