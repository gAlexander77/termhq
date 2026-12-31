---
title: "Running coding agents"
metaTitle: "Run Claude Code, Codex and more side by side — TermHQ"
weight: 60
description: "The parts of TermHQ built specifically for running Claude Code, Codex, and other coding agents."
---

TermHQ is a terminal, so any agent that runs in a terminal runs in it. These are
the parts that exist because of agents specifically.

## Recognizing a running agent

A recognized local agent replaces the terminal's generic mark with its product
icon. This works whether you use a launcher or type the command yourself.
The same live identity appears in Stash, Waiting and Undo Close, including
the latest waiting and undo items in the status bar. Stashing or closing a
terminal for Undo does not freeze its icon: it follows the agent that is
actually running and clears after that agent exits.

**Settings → Agents → Show active agent icons** is on by default. Turn it off
to remove these marks. The window's agent checks stop with them, unless the
[agents sidebar](#the-agents-sidebar) or
[reopening agents after a restart](#agents-after-a-restart) still uses them.
Detection uses local
process ownership, rather than terminal titles or text printed by a command.
It checks about once a second and does not send agent commands or prompts.
GitHub Copilot's native WinGet and Homebrew packages are recognized alongside
its npm installation.

SSH panes, and installations TermHQ cannot identify, keep a generic mark. In a
WSL pane running bash, agents are recognized too, read from the distribution's
own processes while a command runs. A WSL pane running zsh or fish, a `.bashrc`
that replaces `PROMPT_COMMAND`, or `wsl.exe` typed into another shell keeps the
generic mark. On custom or older Windows shells, a background agent can sometimes
look active when the shell does not expose its prompt boundary. An icon
identifies a running program; it does not indicate whether a task succeeded.

Some agents turn a small spinner in front of their terminal title while they
work. A pane's name leaves it out, since the pane's mark already says the agent
is working.

## Launching one in the focused terminal

A terminal pane's header has an **✳** button listing your agent commands —
Claude Code, Codex, OpenCode, Antigravity, Grok Build, Gemini CLI, GitHub
Copilot CLI, Cursor CLI, Muse Code, Hermes Agent and OpenClaw out of the box.
Like the header's other tools, it shows
[while you use the mouse in that pane](/docs/panes-and-layout/#the-pane-header).
Picking one types its command into that
pane's shell and hands keyboard focus back to the terminal. The menu ends with
**Manage agents…**, which opens **Settings → Agents**.

A launcher appears once its command is on your `PATH`, and an install that
predates one of them picks it up on its own. Gemini CLI, GitHub Copilot CLI,
Cursor CLI, Muse Code, Hermes Agent and OpenClaw must also be the product they
claim. A program name can belong to something else — `agent` is also Grok's,
and `copilot` is also AWS's — so TermHQ runs each with `--help` and checks that
it names the right product before listing it. That check passes nothing else,
not your configured prompt or flags, and gives up after five seconds. With none
found, the button stays, dimmed, and takes you to **Settings → Agents** to set
one up. A pane whose shell has ended has no agent button, since there is
nothing to type into, and neither has an [SSH pane](/docs/ssh/): the agents
TermHQ found are on this machine, and the command would run on the far host.

An agent you install while TermHQ is open shows up the next time the window
comes to the front, when Settings or the agent picker opens, or when you press
the refresh button in **Settings → Agents**. On macOS, if the installer added a
folder of its own to your `PATH`, the refresh button is what finds it — see
[Command detection on macOS](#command-detection-on-macos). Once TermHQ has
found it, a terminal you open finds it by name. One that was already open may
not, since its shell's `PATH` was set when it started: typing the name there can
fail, but launching the agent from TermHQ types its full path instead, flags
kept. A WSL terminal still gets the name, since its `PATH` is Linux's.

Use a terminal at an idle shell prompt, and do not launch into a program that
is already using the terminal. To keep that program running, launch the agent
in a new pane instead. Text you typed at the prompt and never ran is cleared
before the agent's command goes in, so a forgotten `git sta` doesn't turn it
into `git staclaude`. In a WSL terminal only the text before the cursor is
cleared, and PowerShell on macOS or Linux clears nothing.

A pane that already has an agent running in it is left alone. Neither the
pane's ✳ menu, nor the numbered picker below, nor the command palette's **Run**
entries type anything into it, and the pane says so — **Claude Code is already
running in this pane**, with that agent's name. The picker's shortcut shows the
same note instead of its list.

TermHQ knows the agent from the ones it recognizes in the pane, whether or not
**Show active agent icons** is on. Where the shell reports each prompt to TermHQ
— as PowerShell, Command Prompt, Git Bash and WSL's bash do on Windows — an
agent a launcher started there also counts until the shell's next prompt, which
covers agents TermHQ doesn't recognize. For a second agent, open it in a pane
of its own; [Duplicate](#a-second-agent-beside-the-first) does that in one step.

In any shell, a second launch into the same pane within three seconds is not sent
at all, so a double click never types the command twice; the pane says **Sent a
moment ago · one command every 3 s**.

The list is yours to edit in **Settings → Agents → Agent launchers**, flags
included, so `claude --dangerously-skip-permissions` is one click rather than
something you retype all day. It holds the agents TermHQ found and the ones you
added or edited yourself. Each row shows the number the agent answers to (a dash
if it has none), its mark, its name, whether its command was found — *found*,
*not on PATH*, *not verified* (found, but not the product it's named for; its
hint says why), or *checking…* — and the command itself. **Add agent** starts a
new row; drag a row by its grip to reorder, or focus the grip and use the arrow
keys; removing one asks **Remove?** first.

Built-in launchers TermHQ has not found wait under the list, folded into
**Built-in agents not detected**, and join it on their own once installed. A
built-in you removed is offered under **Restore removed agents**: one click puts
it back, and it is checked like the rest. Entries whose program is not on your
`PATH` are hidden from the menus automatically, so a launcher missing from the
menu is explained where you would look for it. If the numbered picker has no
available entries, the command palette tells an empty agent list apart from
agents it could not find on your `PATH`.

### Command detection on macOS

Opening TermHQ from Finder or the Dock should find the same agent CLIs as your
terminal. TermHQ reads the `PATH` from your interactive login shell and caches
it, including paths added by Homebrew, npm and shell startup files. IDE and file
openers use that resolved path too. If your shell takes several seconds to start,
agents show up once it has answered. The initial launcher lookup runs in the
background so it does not hold up the interface.

If your shell's `PATH` changes while TermHQ is open — an installer adding a
folder of its own, say — press the refresh button in **Settings → Agents**: it
asks your login shell for its `PATH` again before it looks, so there is no need
to restart. The one under the **Open in IDE** picker does the same for
editors. The quiet checks — when the window comes to the front, or when Settings
or the agent picker opens — keep the `PATH` TermHQ already read, which still
finds an agent installed into a folder already on it. On Windows, TermHQ uses
the path in its process environment plus any folders an installer has added
since, so a new install is found without restarting.

## Launching one in a folder or worktree

You do not need to open a terminal first. Anywhere TermHQ offers an **Open in
&lt;shell&gt;** list — a folder in Files, a favorite, or a row in the global
[Worktrees](/docs/worktrees/) view — open the flyout on the shell you want: click
the chevron at the row's edge, right-click the row, or press <kbd>→</kbd> on it.
The flyout lists the installed agents under the same marks as the pane-header
launcher. Pick one and TermHQ opens that shell in the selected folder, then starts
the agent in it.

A click on the row itself still opens only the shell. The agent list waits behind
the chevron so the ordinary “open a terminal here” action stays unambiguous.

The arrow beside the **+** button in the title bar opens the shell menu, which
reaches the same place without the Files panel: a shell's flyout lists your
favorite folders, and a favorite's flyout lists the agents to start there.

### By number, without the mouse

Several agents across several panes should not mean a trip to a dropdown for each.
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>A</kbd> then a digit runs an agent in the
focused terminal: <kbd>1</kbd>–<kbd>9</kbd> and <kbd>0</kbd> for the tenth, in the
order the list is arranged in Settings. While it is armed, a card lists the
numbered agents so the mapping is never guesswork, and its title names the
terminal the command will be typed into; <kbd>Esc</kbd> cancels.

Only installed agents are numbered — the same `PATH` filtering as the dropdown,
so the numbers always match what you can see. Both the number row and numeric
keypad work, including <kbd>0</kbd> for the tenth entry.

The chord needs a **terminal** with its shell still running, since what it does
is type a command into it. With an [editor](/docs/editor/) or a
[browser pane](/docs/browser-panes/) in front, a terminal whose shell has ended,
or an SSH pane, it does not open a picker that could not work: the key goes on to
the pane, and the command palette's **Run an agent by number** row says why.

The command palette also lists each installed agent by name — **Run Claude
Code** and the like — to type into the focused terminal.

## A second agent beside the first

Duplicating a terminal that has an agent running in it — the pane header's
clone button, or <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>J</kbd> — starts the same
agent in the copy. It's a fresh session from that agent's launcher, in the same
shell and, with **Clone keeps directory** on, the same folder. It isn't a copy of
the running conversation. **Settings → General → Clone starts the agent too**
turns this off, and the copy is then a plain shell. So is the copy of an agent
that has no launcher in **Settings → Agents**.

To choose for one copy, right-click the clone button: **Clone with** the agent,
by its launcher's name, or **Clone as a plain terminal**. The one a click would
make is marked **default**. With no agent running in the pane, or one without a
launcher, the menu holds **Clone** alone.

## Agents that work TermHQ themselves

Agents can also use TermHQ for themselves: list and read the other panes, start
another agent and hand it a task, open files, or ask you a question, each only as
far as you allow in **Settings → MCP**. See
[Letting agents use TermHQ](/docs/agent-tools/).

You can follow that work from the panes themselves. A pane an agent started says
**from pane 3** in its header, and the pane that started it counts its helpers
in a chip of its own. When one agent leaves another a message, the sender and
its first line show for a moment under the receiving pane's header.

<span id="knowing-when-one-has-finished"></span>

## When a pane needs your attention

<figure class="clip"><video class="clip-video" src="/media/clips/06-waiting-notice-and-shelf-restore.mp4" poster="/media/clips/06-waiting-notice-and-shelf-restore.jpg" width="1280" height="720" muted loop playsinline preload="none" controls aria-label="A stashed agent waiting for input shows in the status bar; one click brings it back."></video><figcaption>A stashed agent waiting for input shows in the status bar; one click brings it back.</figcaption></figure>

The problem with running several agents is not starting them, it is noticing when
one stops.

A pane that was busy while it was out of sight and has since gone quiet gets a
pulsing header: the icon at its left that shows what kind of pane it is
pulses in the theme's attention color, and an inset wash and the bottom hairline
breathe with it. A stashed terminal moves to the top of the stash shelf under
**Waiting on you**, with the time it went quiet, and its row glows the same
way, so a parked job can still get your attention. This works for
longer-running commands as well as coding agents.

Only a pane out of sight can be waiting: one behind another pane's maximize, or
one parked on the stash shelf. A pane you can see, focused or not, never counts.

Waiting panes collect in the bottom status bar as a count — **N waiting** —
that stays as long as anything is waiting. For a few seconds after a new pane
goes quiet, a chip joined to its left names that pane, with **Show**, over a
highlight that drains away; click the chip to jump straight to it. Click the count to open the list,
newest first, laid out like the stash shelf's: each entry shows what kind of
pane it is, its name and its folder — followed by **· stashed** when it is
parked on the shelf — and, at the right, the time it went quiet, such as
*2:45 PM*.

Click an entry to focus that pane, restoring it from the shelf or bringing it
back into view if another pane is maximized. From the keyboard, <kbd>Tab</kbd> to
the count and press <kbd>Enter</kbd>: the list opens with focus on its first
entry, <kbd>↑</kbd> <kbd>↓</kbd>, <kbd>Home</kbd> and <kbd>End</kbd> move between
entries, and <kbd>Enter</kbd> or <kbd>Space</kbd> jumps. The **×** on an entry —
or <kbd>Delete</kbd>, or a middle click — dismisses only the notice; it does not
close the pane or stop its work. With more than one waiting, **Dismiss all** at
the foot of the list clears every notice at once. <kbd>Esc</kbd> closes the list
without clearing it.

<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd> — **Jump to the newest waiting
pane** — goes straight to the pane that went quiet most recently, the first entry
in the list, without opening it.

Notices do not expire on a timer. Returning to the pane, dismissing its notice,
or closing the pane clears its entry. Leaving the maximize clears the notices of
the panes in the grid, and opening the stash shelf clears those of the stashed
panes. The waiting item disappears when the list
is empty by default. To keep it visible, enable **Settings → Agents → Always
show it, even when nothing is waiting**. It then reads **0 waiting**, and opening
the empty list shows **Nothing waiting right now.**

When an agent asks for permission or an answer while you are in another app,
TermHQ puts a badge on its taskbar button (its Dock icon on a Mac) and flashes
once. The badge goes when you come back. **Taskbar / Dock attention badge** in
**Settings → Agents** turns it off.

When TermHQ is in the background, a pane out of sight that goes quiet also sends
a native OS notification, and the in-app entry is waiting for you when you
return. **Show
waiting panes in the status bar** in **Settings → Agents** controls both kinds
of notification;
**Agent idle badge** controls the pane and shelf highlights separately.

TermHQ ignores the echo of your own typing, work that finished in view, and jobs
over in under three seconds. A fresh terminal's startup output does not trigger
a waiting notice before you run a command or launch an agent in it.

**Quiet does not necessarily mean finished or successful.** An agent may be
thinking or asking for input. Read the pane's output to confirm its state. The
default quiet period is 10 seconds; increase **Quiet seconds before badge** in
**Settings → Agents** if an agent is being flagged during normal pauses. That
threshold also applies to waiting notices.

## The agents sidebar

The agents sidebar is on by default, and **Settings → Agents → Agents
sidebar** turns it off. Off, you won't see any of it: no agents button in the
title bar, no sidebar and no agent status on pane icons, and its two commands
in the palette are refused and say where to turn it on. If you had it off
while it was a preview, the update to 0.3.10 turned it on once; turn it off
after that and it stays off.

The sidebar itself stays closed until you open it. The agents button in the
title bar shows and hides it, as does **Settings → Agents → Show the agents
sidebar**. It is a second sidebar, on the side the Files and Git sidebar is
not, and **Settings → General → Sidebar side** swaps the two. The button also
counts the agents in this workspace that are blocked or done, so it tells you
someone needs you while the sidebar is closed. **Settings → Agents → Show the
count on the agents icon** takes the number off; the button's tooltip still
says how many agents want you.

Right-click the button, or press <kbd>↓</kbd> with the keyboard on it, for a
menu: **Show agents sidebar** (or **Hide agents sidebar**) and **View agent
usage**, which opens the [usage popup](#agent-usage-preview) over the corner
of the panes without opening the sidebar. Each row shows its shortcut, once it
has one.

Under the sidebar's title, **Current** and **All workspaces** choose what it
lists. **Current**, the default, is every agent running in this workspace,
stashed panes included. **All workspaces** adds the agents in your other
workspaces on this computer, whether a window shows them or not: each
workspace's agents sit under its name, this one's first, and clicking a name
folds its list. A [server workspace](/docs/remote-workspaces/)'s window lists
its own agents only. Within each list, agents are grouped by what each one is
doing:

- **Blocked**: waiting for you, on a permission, a question or a sign-in.
- **Done**: it finished a turn while you were looking at another pane.
- **Working**
- **Idle**

The number beside the title counts the agents listed; hover over it for how
many are in each state. The **+** beside it lists your installed agents, to
start one in a new terminal.

Every row is two lines beside the agent's mark. The first has the pane's name
and a time that counts up: how long the agent has worked or waited, or how long
ago it finished. A stashed pane has the shelf's icon beside the time. The
second line has the agent's state, then its folder. When there is something to
say, it takes the folder's place: the last thing a working agent did, one line
read from its pane (Claude Code and Codex mark their work in a way TermHQ can
read), or how long a finished turn took. Rest the pointer on a row for two
seconds to read its full path.

A ring around the mark shows the state: an arc that travels around
the mark while the agent works, a closed ring when it is blocked, and a closed
ring with a check when it is done. Click a row to go to the pane, off the stash
shelf if it was there.
A row in another workspace takes you to that workspace: its window comes to
the front if it has one, and otherwise this window
[switches to it](/docs/workspaces/), on that agent's pane. Looking at a done
agent's pane settles it to idle.

Each agent's pane shows its state as well, on the icon at the left of its
header. While the agent works, a reflection flows upward through the icon;
once it is done, the icon glows steadily in the theme's attention color. A
blocked or failed agent's icon keeps its usual colors unless you turn on
**Warning and error glows** in **Settings → Agents → Terminal icons**; the
sidebar and the icon's tooltip report both either way. The same settings hold
**Working icon speed**, from **Off**, a steady glow, up to 200%, and **Done
glow brightness**, from 0 to 100%, where 0 turns the glow off. With
**Settings → Appearance → Chrome finish on logo** off, a working agent's icon
keeps solid theme colors, with no reflection.

A blocked agent's row unfolds into a card with its whole question. When Claude
Code asks for
permission to run something, the card has **Allow once** and **Deny**. They
answer the prompt in the agent's pane, with the number the prompt itself shows
for yes or no, read from the screen when you click. Every other question, and
any prompt TermHQ can't read, has **Answer in the pane**, which takes you to
it. Claude Code's question about trusting a folder is one of those. The
buttons answer only this workspace's agents; for one blocked in another
workspace, click its row and answer it there.

When an agent's state changes, its row glides to its new group and shows the
change once: a flash of the warning color when it gets blocked, a check and a
single pass of light when it finishes. A turn that ends in the pane you are
looking at goes to Idle, not Done, and shows the same mark. While any agent
works, the agents button in the title bar turns. **Settings → Agents → Turn
the agents icon while agents work** keeps it still, and nothing in the
sidebar moves with **Settings → Appearance → Animate panes** off or with
reduced motion in your system settings.

With no agent running, the sidebar lists the agents in **Settings → Agents →
Agent launchers** that are installed on your computer. Click one to start it
in a new terminal.

Claude Code, Codex and GitHub Copilot CLI tell the terminal what they are
doing, so their state is their own word, in either terminal engine. When
Claude Code runs subagents or background tasks, its row shows the agent's own
state, and counts it as working while any of them is. A count beside its
name, such as **+2 tasks**, says how many are running; hover over it for the
ones that gave a title. For an
agent that doesn't say, TermHQ reads its output instead. That tells working
from finished, but it can't tell when one is waiting for an answer, so such
an agent is never shown as blocked. An agent is listed when TermHQ finds it
running, with the same check as [the agent icons](#recognizing-a-running-agent),
which the sidebar keeps running even with **Show active agent icons** off, or
when it reports its state itself. Any program can report its state, with
`termhq report`: see
[Letting agents use TermHQ](/docs/agent-tools/#reporting-to-the-agents-sidebar).

<span id="antigravity-cli-status"></span>

Antigravity CLI (`agy`) says what it is doing through its hooks instead.
**Settings → Agents → Antigravity CLI status hooks**, there while the agents
sidebar is on, has an **Add** button that writes TermHQ's entry into
Antigravity's `~/.gemini/config/hooks.json`, beside any hooks of your own, and
**Remove** takes it out again. If that file isn't valid JSON, TermHQ leaves it
alone and says why. An `agy` session you start after that reports to the
sidebar: working, with what its current tool is doing, such as *Editing
app.ts*; blocked on a question it asks you; done; or stopped with an error,
which shows among the blocked agents with **Show the pane**. While its own
background tasks finish, its row reads *Waiting on background tasks*. The
hooks report only from TermHQ's own terminals, and only while **Settings →
MCP** allows the `report` tool: set it to **Off** or **Ask first** and they say
nothing.

The sidebar keeps track while you are elsewhere. TermHQ's terminal host keeps
the last status each agent reported, also while no window shows its
workspace. Switch a window to another workspace and back, and the sidebar
shows what changed meanwhile: an agent that finished while you were away is
**Done**, and one you had already seen finish stays **Idle**. A workspace you
open again starts from each agent's last report, rather than from nothing.
With **All workspaces** on, the sidebar holds still through the switch, and
the workspace you open shows its agents at once.

<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd> (<kbd>⌘</kbd>+<kbd>Alt</kbd>+<kbd>B</kbd>
on macOS) shows and hides the sidebar: **Agents: Toggle the agents sidebar**.
**Agents: Go to the next agent**, which steps through this workspace's agents
in the list's order, blocked agents first, has no shortcut until you give it
one. Neither has **Agents: Show agent usage**, which opens and closes the
[usage popup](#agent-usage-preview) from anywhere. Give them keys in
**Settings → Shortcuts**.

## Agent usage (preview)

How much have your agents used today, and how close are you to a plan's
limit? **Agent usage** is a popup that answers both. The
[agents sidebar](#the-agents-sidebar)'s **Usage** button opens it beside the
sidebar, and **View agent usage**, in the menu of the title bar's agents
button, opens the same popup over the corner of the panes with the sidebar
still closed. **Usage** in the status bar, after Worktrees, opens it above the
bar's left end; **Settings → Agents → Usage in the status bar** takes that item
away. So does **Agents: Show agent usage**, once you give it a shortcut
in **Settings → Shortcuts**: the same keys, or <kbd>Esc</kbd>, close it and put
the keyboard back in the pane you were in. It is a preview, and off until you
turn it on: **Turn on usage
tracking** in the popup, or **Settings → Agents → Agent usage tracking
(preview)**. The sidebar's button and the title bar's menu go away with
**Settings → Agents → Agents sidebar** off.

In a [server workspace](/docs/remote-workspaces/) the popup is headed with the
other computer's name and shows the agents on that computer, once it runs
TermHQ 0.4.5 or later.

### Tokens, from local logs

Usage tracking reads the logs Claude Code, Codex, Grok Build and GitHub Copilot
already keep on your computer, so it counts every session on this computer,
including ones run outside TermHQ. It reads files and nothing else: no
sign-in, no network, no program run. TermHQ remembers how far it has read
each log, so a later read takes only what was added; the first read of a long
history can take a while, and the popup counts the files as it goes. Logs are
read when the popup opens, when you press **Refresh usage**, and when you come
back to the window while the popup is open, never while it is closed.

An agent appears in the popup only once it has usage to show: an agent with
neither tokens nor plan limits to report gets no card, whatever the reason,
and with nothing to show, the popup says **No usage to show yet.** The agent
closest to a limit comes first, then the one with the most tokens today.

**Detailed**, the default, shows each agent's plan limits and how long until
each resets, its tokens today, and how they split between input, cache and
output. **Compact** gives each agent one line: its tightest limit and when it
resets, or its tokens today. Click an agent's heading for the rest: its full
report in Compact, and in either layout its own token history. TermHQ
remembers the layout. **Token history**, below the cards, adds up every
agent's tokens: today, the last 7 and 30 days, and a chart of the last 14
days. Today starts at midnight on your computer's clock.

Codex packs its finished sessions into compressed files, and those count too.
Versions before 0.4.3 missed them, so your Codex totals may go up after the
update. Gemini CLI no longer has a card; its
[launcher](#launching-one-in-the-focused-terminal) is still there.

Codex also writes its plan limits into its logs, so its card can show them
with nothing more turned on. A reading from a log says when it was recorded,
and one over half an hour old is marked **Stale**.

### Plan limits, from each agent's own program

For current plan limits, turn on a second switch: **Turn on plan limits** in
the popup, or **Settings → Agents → Plan limits in the usage popup**, which
appears once usage tracking is on. It is off by default because it does more
than read files. **TermHQ never reads an agent's sign-in token.** It runs each
agent's own program instead, which signs in as it always does and contacts its
own service:

- **Claude Code**: asked for its usage in a session of its own, in its safe
  mode, that isn't saved. It opens no terminal, and leaves your status line and
  settings alone.
- **Antigravity**: `agy usage --json`.
- **Codex**: `codex app-server`, asked once for its rate limits. Its card also
  says how many resets you have available, when it reports any.
- **Grok Build**: `grok usage --json`, or, where that declines, the way code
  editors ask it.
- **GitHub Copilot**: `copilot`, asked for the quota of the account that is
  signed in. If it can't answer, TermHQ shows the quota Copilot last saved on
  your computer, and how old it is.

None of them is sent a prompt, so asking uses none of your plan. The limits are
the ones each agent reports, under its own names, so a new limit or model shows
up without a TermHQ update.

TermHQ asks when the popup opens and when you press **Refresh usage**, never
on a timer. Opening the popup again within a minute shows the answers it
already has; **Refresh usage** always asks again. Each agent's limits appear
as its program answers, and replace any reading from a log. TermHQ writes none
of them to disk.

Each limit is a bar, with how long until it resets. **Used** and **Left**, at
the top of the popup while any agent shows a limit, choose which side of the
bar you see; **Settings → Agents → Show plan limits as** is the same choice. A
bar changes color as it nears its limit, at 80% and again at 95%.

## Agents come up in color

Coding agents often render monochrome inside other terminals, and the usual
culprit is not the agent. When one tool launches another, environment variables
leak: a `NO_COLOR=1` set by whatever started your terminal is inherited by every
shell it spawns, and well-behaved programs obey it.

TermHQ scrubs those leaked variables on every shell it starts and sets the
capability variables that say color is supported. Agents come up in color
because the environment they are handed is correct, not because TermHQ
special-cases any particular tool.

## Panes are born at their final width

A pane is created at the size it will be displayed at, so a shell's startup
output — and an agent's first banner — is composed for the width you will read
it at rather than reflowed afterwards.

## Watching several at once

<figure class="clip"><video class="clip-video" src="/media/clips/agents-in-parallel.mp4" poster="/media/clips/agents-in-parallel.jpg" width="2560" height="1440" muted loop playsinline preload="none" controls aria-label="Follow Claude Code and Codex in the Agents sidebar while two terminals keep running."></video><figcaption>Follow Claude Code and Codex in the Agents sidebar while two terminals keep running.</figcaption></figure>

Tiling is the point. Agents working means panes visible, not tabs where all but
one are hidden. There is no cap on how many — the grid keeps growing, and when
it gets busy you can park the ones you are not watching without stopping them.

Each pane's font size is independent, so an agent producing a wall of output can
be small while the shell you type in stays comfortable.

## Watching what an agent is building

An agent building a web app is producing something you have to look at, and
alt-tabbing to a browser window is how you lose the pane it is working in.
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>B</kbd> opens a
[browser pane](/docs/browser-panes/) in the grid instead — point
**Settings → Browser → New panes open** at `localhost:3000` and every new one
lands on your dev server. Drag the boundary between it and the agent's terminal
to give the page the width it wants; a web page has a natural width and a
terminal does not.

## Long jobs survive you leaving

Agents run long. Because shells live in a separate process
([Persistent sessions](/docs/persistent-sessions/)), you can quit TermHQ while
an agent is mid-task and pick it up later with its output intact.

The computer doesn't go to sleep on its own while an agent works, in any
workspace, whether its window is open or not. Once every agent has finished or
is waiting for you, it can sleep again within about a minute. The display still
turns off, closing the lid still puts a laptop to sleep, and on battery Windows
may sleep anyway. An agent that shows nothing new for ten minutes no longer
counts. **Settings → Agents → Keep awake while an agent works** turns this off.

Installing an update restarts the shells, however. Finish important jobs before
choosing **Update and restart**; see [Updating](/docs/installation/#updating).

### Agents after a restart

A restart of your computer, or an update, ends the agents in your terminals.
The terminals come back as new shells in the same folders, and TermHQ
remembers which agent ran in each. At the next launch it asks **Reopen 2
agents?**, listing each agent with its mark, its terminal's folder and the
full command it will be started with. **Reopen all** (**Reopen**, for a single
agent) starts each one again in the terminal it ran in; **Skip** keeps the
terminals as they are. Check **Always reopen agents** before you reopen, and TermHQ does
it from then on without asking. The offer waits for one of the two buttons: a
click outside it or <kbd>Esc</kbd> no longer dismisses it.

Claude Code can go on with the conversation it had. Choose **Add** once, in
**Settings → Agents → After a restart → Continue Claude Code's conversations**.
It adds three hooks to Claude Code's own `settings.json`, beside any of yours,
that tell TermHQ which conversation each terminal has open, so two agents in one
folder each get their own back. A conversation is known from its next message
on. **Remove** takes the hooks out again.

Each row in the question then has a choice:

- **Continue its conversation** — the one that terminal had.
- **Choose a conversation** — opens the agent's own list. Claude Code and Codex
  have this choice without any setup.
- **Start fresh** — a new conversation. Other agents always start this way.

**Settings → Agents → After a restart → Reopen agents** chooses **Ask** (the
default), **Always** or **Never**. Remembering which agent ran where uses the
same check as [the agent icons](#recognizing-a-running-agent), so it runs even
with **Show active agent icons** off, unless this is **Never**.

## Directory awareness

TermHQ knows which directory each pane is in, and keeps up as the shell moves
around. The file panel follows the focused pane, so it is already showing the
folder the agent is working in rather than your home directory. So does Source
Control — repository, branch, changes, staging, commits and history for whichever
pane you are looking at, which is how you review and ship what an agent just did
without leaving the app.

If you use separate Git checkouts for parallel tasks, the global
[Worktrees](/docs/worktrees/) view keeps them grouped by repository and puts a
terminal or agent action directly on each one. It shows checkout state without
guessing whether an agent is running there.

Files follows WSL directories too, and Source Control opens repositories inside
WSL with that distribution's own git.

**Open in IDE**, in the menu you get by right-clicking a pane's header, opens
that directory in your editor, for the moments when the right move is to take
over by hand. For a smaller
intervention — one line in a config, a typo in a prompt file — an
[editor pane](/docs/editor/) opens the file right there in the grid, beside the
agent that is waiting on it. A file an agent rewrites while you have it open
reloads on its own, or asks first if you have unsaved edits of your own.

The editor it opens is the one chosen in **Settings → Agents → Open in IDE**,
and the same choice serves every **Open in IDE** in the app. The
picker lists the supported editors installed on this machine, each under its
mark: Visual Studio Code, Visual Studio (on Windows), Cursor, Antigravity IDE,
Windsurf, VSCodium, Zed, IntelliJ IDEA, PyCharm and WebStorm. **Automatic** uses
the first one listed. An editor you pick stays picked, and if it goes missing it
is marked *not found* rather than swapped for another. **Use IDE command…**, at
the end, runs a command of your own, flags included; a configuration from before
the picker starts there, so its command keeps working. With no supported editor
found, the picker says so and the menus leave **Open in IDE** out: install one
and press the refresh button under the picker, or give a command of your own.

## Dictating to an agent

Prompts are long, and typing them is the slow part. TermHQ's dictation types
into the terminal you started it in, so you can talk a prompt at an agent and
edit it before sending — and click over to another pane while it transcribes
without the words following you. Opt in to **Hold to talk** and holding the
space bar for a moment is the whole gesture, the way Claude Code's own
dictation works, for every program; rebind it to a key of its own (Right Ctrl,
say) and Claude Code's keeps working beside it.

Transcription happens on your machine, on a local speech model you pick and
download once in **Settings → Voice** (or bring your own) — which matters for
a tool sitting in front of proprietary source. English by default, fifteen
other languages in the same panel. Linux support is pending. The whole feature
has its own page: [Dictation](/docs/dictation/).

## Keeping their keystrokes theirs

Agents with full-screen interfaces want chords TermHQ also uses. Ultra focus
hands the terminal every key unmodified; only its own toggle and
<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>V</kbd>, which pastes, stay TermHQ's. See
[Keyboard shortcuts](/docs/keyboard-shortcuts/#when-a-terminal-program-wants-the-same-key).
