---
title: "Theming"
metaTitle: "Terminal themes and Open VSX import — TermHQ"
weight: 90
description: "Built-in themes, writing your own, backgrounds and frosted glass, splitting the terminal palette, and importing and improving themes from Open VSX."
---

TermHQ ships with ten built-in themes and will use any valid theme file you add.

Dark: **Default**, **Void**, **Pitch** (pure black, for OLED), **Graphite**,
**Abyss**, **Aurora**, **Ember**, **Moss**. Light: **Paper** (true white) and
**Dawn** (warm cream).

**Default** uses neutral black, gray and white with a restrained glass-inspired
finish. The controls, spacing options and interactions are shared across all
themes; choosing a downloaded theme keeps that theme's palette. The default look
does not recolor themes you already installed.

Focused panes have a restrained, theme-colored glow around their outer edge.
The pane header keeps its normal divider, so focus is marked on the frame rather
than by an extra line inside it. This applies to downloaded themes too. Boxy
panes keep the cue inside their edge; increased-contrast settings remove the
halo. To make the focused pane stand out further in any theme, turn on
**Settings → Appearance → Dim unfocused panes**, which washes the others toward
the theme's background.

A few themes make their accent transparent. TermHQ then stands the theme's own
focus, link or text color — the first of them that is visible — in for the
accent everywhere it paints: focus rings, primary buttons, the focused pane's
mark, unsaved-tab markers, the branch name and progress bars. The theme's file
is not rewritten; the stand-in lasts only while that theme is applied.

## Choosing one

<figure class="clip"><video class="clip-video" src="/media/clips/17-command-palette-themes.mp4" poster="/media/clips/17-command-palette-themes.jpg" width="2560" height="1440" muted loop playsinline preload="none" controls aria-label="Use the command palette to try Aurora, Abyss and Ember, then return to Default."></video><figcaption>Use the command palette to try Aurora, Abyss and Ember, then return to Default.</figcaption></figure>

**Settings → Appearance → Theme**. Type to filter the list, then arrow or hover
through it to preview. The app repaints behind the dropdown — chrome, terminal
palette, editor and all — with the option you started on badged `current`.
<kbd>Enter</kbd> or a click keeps that one; <kbd>Esc</kbd> or a click elsewhere
puts back where you were. Nothing is written to disk until you keep something, so
looking at thirty themes costs zero saves. A theme you keep applies to every
open window at once.

Under the picker, a strip shows every theme drawn small in its own colors — a
title bar, a sidebar and a few lines of code. Arrow along it to try each look
on the whole window; <kbd>Enter</kbd> or a click keeps one, and <kbd>Esc</kbd>,
or leaving the strip without keeping one, puts back what you had. Its last tile,
**Browse more…**, opens the [Marketplace](#importing-vs-code-themes).

The same applies to other saved shared settings, including your terminal
theme, favorites and shortcuts. Previewing a theme stays in the window where
you are choosing it; keeping it updates the other open workspaces without
reopening them.

## The terminal palette can differ from the interface

A theme has two halves, and they can be driven by different themes.

**Settings → Appearance → Terminal theme** picks any theme as the source of the
terminal palette while the chrome stays on another — Graphite chrome hosting a
Dracula terminal is a preference, not a fork. Leave it on **Match app theme**
and the terminal follows the app theme.

For hand-made and built-in themes, that terminal palette also supplies the
editor's syntax colors. Choosing a separate terminal theme therefore gives the
terminals and editor the same visual language while leaving the surrounding
workbench alone.

Worth knowing if you author a theme whose two halves only look right together:
your `terminal` block may end up in use under somebody else's `ui` block.

## Backgrounds

**Settings → Appearance → Background** puts a picture, a GIF or a looping video
behind your terminals, and it works with every theme, light or dark. The
background lies on the terminal palette's own `background` color, drawn at the
**Transparency** you set, and the terminals let it through. So
`terminal.background` becomes the base color under the picture, and a picture
set to **Fit** that does not fill the grid sits on that color.

The rest of the theme draws as usual. Pane headers stay solid unless
[Frosted glass](#frosted-glass) is on, and web pages keep their own surfaces.
Editor panes do too, until you turn on **Show background in editor**: they then
share the picture with the terminals, at the same transparency, blur and fit,
in Markdown reading and split views as well. Turn it off and the editor has its
theme's background back. Terminal text renders slightly softer while a background is
set, because the terminal then draws on a see-through surface; pick **None** and
full sharpness returns.

Dim and italic text let the image show through their default background,
while explicit background colors, inverse text and selections stay visible.
**Improve text contrast** is on by default and helps faint text stand out
against the terminal theme. Turn it off to preserve the CLI's exact colors.
This adjusts contrast against the theme, not against each pixel of your
picture; reduce **Transparency** if a bright image still makes text hard to read.

A background belongs to the whole app, like the theme: one for every workspace,
and a change reaches every open window at once. Files over 1 GB are refused.
Blur, Fit and playback speed are covered under
[Configuration](/docs/configuration/#appearance).

## Frosted glass

**Settings → Appearance → Frosted glass** carries the background under the rest
of the window. Its colors show, heavily blurred, through the sidebars, the title
bar, the status bar and the pane headers, and menus and Settings get a denser
version of the same glass. It is off until you turn it on, and it works with
every theme. Without a background, the glass takes a soft sheen from the theme's
accent instead.

**Glass strength** appears under the switch once a background is chosen. It sets
how much of the picture's color comes through, from 0% (the plain theme color)
to 40%, and starts at 18%. A light theme over a dark picture may need more
before you notice it. As the glass clears, its gray text moves toward the
theme's main text color so it stays readable; a very bright picture under a dark
theme, or a very dark one under a light theme, can still make small text hard to
read at the top of the range. A title bar or status bar with text colors of its
own from the theme keeps a denser tint.

Frosted glass steps aside when your system asks for reduced transparency, more
contrast or forced colors. It has no effect on terminal text, and the editor
keeps its own switch, **Show background in editor**.

## Backdrop

When the command palette, the workspace picker, Settings, the worktrees view,
History or a Git diff opens, the window behind it dims and softens.
**Settings → Appearance → Backdrop blur** sets how soft, from off to 12 px
(2 px by default), and **Backdrop darkness** sets how dark, from off to 80%
(40% by default); a light theme dims more gently at the same setting. Both
change the window behind Settings as you drag, so you can judge them in place.

## Writing your own

Themes are JSON files in the `themes/` directory inside your configuration
folder ([Configuration](/docs/configuration/)). Drop one in, reopen Settings, and
pick it. **Settings → Appearance → Folders → Themes folder** opens that directory.

A theme has a name and those two sections:

```json
{
  "name": "My Theme",
  "ui": {
    "bg": "#09090b",
    "panel": "#0b0b0e",
    "hairline": "rgba(255,255,255,0.08)",
    "hairlineStrong": "rgba(255,255,255,0.14)",
    "ink": "#fafafa",
    "muted": "#8a8a93",
    "faint": "#7d7d86",
    "accent": "#7c8cf8",
    "rec": "#ff5c5c",
    "attn": "#e8b34c",
    "selection": "#7c8cf84d"
  },
  "terminal": {
    "background": "#0b0b0e",
    "foreground": "#d6d6dc",
    "cursor": "#7c8cf8",
    "selectionBackground": "#3a3f6e80",
    "black": "#1a1a1f", "red": "#ff6b6b",
    "green": "#6bd68a", "yellow": "#e8c56b",
    "blue": "#7c8cf8", "magenta": "#c98bf0",
    "cyan": "#6bd6d6", "white": "#d6d6dc",
    "brightBlack": "#5a5a63", "brightRed": "#ff8a8a",
    "brightGreen": "#8ae5a5", "brightYellow": "#f2d98a",
    "brightBlue": "#9aa6fa", "brightMagenta": "#dba6f5",
    "brightCyan": "#8ae5e5", "brightWhite": "#fafafa"
  }
}
```

- **`ui`** colors the application around the terminals. The base colors above
  are enough for a complete theme: TermHQ derives every surface you leave out.
  A theme can optionally take individual control of the title bar, status bar,
  sidebar, pane headers, popups, menus, inputs, buttons, selections, focus rings,
  links, warnings, success states, and Git file colors. The commented template
  names every option.
- **`terminal`** colors the terminals themselves: the sixteen ANSI colors plus
  background, foreground, cursor and selection.

A few things you do not have to theme:

- **Workbench surfaces** are derived from the base colors until you override
  them. A small theme still paints the whole application, including light
  themes, without needing dozens of entries.
- **`ui.selection`** colors selected text in the chrome — inputs, file names,
  settings copy. Omit it and it falls back to `accent` at 30%. The terminal's own
  selection is the separate `terminal.selectionBackground`, because the terminal
  draws that one itself.
- **`ui.attn`** is the attention color for agent-idle badges and the waiting dock.
  Omit it and attention surfaces follow `accent`. A color chosen in **Settings → Agents →
  Notification color** overrides it, so a theme cannot count on winning that one.
- **`ui.gitIgnored`** colors only the name of a Git-ignored file or folder in
  the Files tree. Its icon keeps its color and the row is never dimmed. Omit it
  and the name follows `faint`.
- **`terminal.background`** also paints the padding ring between the rows and the
  pane frame, so a theme whose terminal differs from `panel` still reads as one
  surface rather than a black frame.
- **The terminal's scrollbar** is the same slim, rounded thumb as the rest of
  the app, drawn in `terminal.foreground` — faint at rest, stronger under the
  pointer — so it shows in any terminal palette, even one themed apart from the
  app. It stays in view whenever there is scrollback to reach, and runs the
  full height of the pane. Press anywhere in its lane and the thumb comes to
  that spot and stays in hand, so moving on drags it.

`accent` marks the active parts of the interface. When a theme supplies more
specific colors, focus rings, buttons, selected rows, links, and Git states use
those instead of forcing the accent into every role. `panel` should sit slightly
above `bg` in lightness; the hairlines are the borders everywhere.

TermHQ keeps text readable in built-in and downloaded themes. `muted`, `faint`,
`link`, `warn`, `ok` and the Git added, modified and deleted colors are raised
toward `ink` until they reach a 4.5:1 contrast on the theme's own surfaces. The
accent gets the same floor wherever it is read as text — a branch name, a
selected tab — while buttons and other fills keep its exact color. In a theme
you write, the colors you name are drawn exactly as written, and the floor
covers only the ones you leave out. The example's `faint` clears 4.5:1 by
itself, which is why it reads `#7d7d86`.

### The template is the contract

TermHQ writes `_template.jsonc` into your themes folder and keeps it current on
every launch. It is a fully commented copy of every themeable key, so "Themes
folder" always lands you next to working documentation.

It never loads as a theme itself: the loader skips `.jsonc` files and anything
whose name starts with `_`. That prefix is also how you park a theme you do not
want listed.

Themes you add yourself are listed under **Custom themes** in the Marketplace's
**Installed** view, each as a tile; the tile's trash button, or
<kbd>Delete</kbd> on the tile, asks before deleting its file. Built-in themes
are compiled into the app and have no file to remove.

## The editor follows the theme

Editor panes, diff views, and rendered Markdown now change with the active
theme — background, gutter, cursor, selections, widgets, diffs, and syntax. A
light workbench gets a light editor rather than dark syntax on a pale surface.

Built-in and hand-made themes derive syntax from the active terminal palette,
so the editor and the terminals beside it feel like one environment. Themes
imported from Open VSX keep the extension's own editor colors and syntax rules.

If you are authoring a theme and want exact control, `_template.jsonc` includes
an optional `editor` section. Most themes do not need it.

## Importing VS Code themes

**Settings → Appearance → Manage themes → Marketplace & installed…**, or
**Browse more…** at the end of the theme strip, opens the Marketplace, a page
inside Settings for [Open VSX](https://open-vsx.org/), a vendor-neutral
extension registry. Its header does one job per row: a crumb back to
Appearance, a **Themes** / **Icon packs** switch, the **Browse** and
**Installed** tabs (Installed with its count), and a search that
<kbd>/</kbd> reaches from anywhere on the page. **Browse** lists the
most-downloaded packs until you search, and loads more as you scroll.
<kbd>Esc</kbd> backs out one step at a time — an open menu, then the search,
then the page itself, back to Appearance.

### Packs and variants

One extension can contain several color themes, such as light, dark and softer
contrast variants. TermHQ keeps that relationship visible:

1. In **Browse**, pick a pack in the list. Its details show beside the list:
   publisher, version, downloads, description, and the variants it includes.
2. **Install pack** downloads its variants without changing your current theme.
   The pack's variants then appear in its details as tiles, each drawn in its
   own colors.
3. Click a tile, or press <kbd>Enter</kbd> on it, to apply that variant.
   Applying an installed variant does not download it again. The tile the app
   uses is checked, and the one your terminals use says **Terminal theme**.

**Installed** shows each installed pack with its variants as tiles, and
**All**, **Dark** and **Light** narrow them by tone. Search it by pack, variant
or publisher to narrow the list further. A tile's trash button, or
<kbd>Delete</kbd> on the tile, removes that one variant; a pack's menu has
**Update pack** and **Remove pack…**, which deletes all of its installed
variants. In **Browse**, an installed pack's details offer the same **Update
pack** and **Remove pack**. Removing asks first with a list of everything it
deletes, even when your search shows only one match, says when the app or
terminal theme will switch back as a result, and puts the count in its button.
**Update pack** checks for a newer release first and says so when the pack is
already up to date. Updating a pack can bring back a variant you removed.

When Open VSX can't be reached, Browse says so, with **Try again** and **Show
installed**; the packs you already have keep working without it. A search that
finds nothing offers **Clear search**, and an empty Installed view offers
**Browse packs**.

### Improving a downloaded theme

A downloaded theme was written for another editor's window, so some arrive with
text you can't read, no visible highlight color, or an outline, a selected row
or a button that disappears. TermHQ can improve such a theme as it draws it. It
fixes only what is hard to see, with the theme's own colors, and never changes
the theme's file. Backgrounds and syntax colors stay as the theme has them.

When a pack you install has something to improve, the Marketplace asks:
**Improve** or **Keep as downloaded**. Check **For every downloaded theme** to
make that answer the rule from then on. A pack with nothing to improve installs
without a question.

You can change your mind at any time:

- **On a tile** — in **Installed**, an improved variant wears an **Improved**
  tag, and one that could be improved shows **Improve** under the pointer.
  Click the tag to switch that variant. Its tip names what changes, such as
  error text, terminal colors or the highlight color.
- **For a pack** — its menu has **Improve every variant**, or **Show as
  downloaded** once they all are.
- **For the theme you are using** — a switch in **Settings → Appearance →
  Theme**, named after the theme, lists what it fixes.
- **For everything** — **Settings → Appearance → Improve downloaded themes**:
  **Ask at each download** (the default), **Always** or **Never**. Always and
  Never apply to every downloaded theme, and you can still switch one
  afterwards.

Themes you downloaded before stay as they were until you choose. Built-in themes
and themes you make are never improved, and a theme with nothing to fix has no
tag. A pack installed by a much older TermHQ has less to work from; **Update
pack** downloads it again.

### How imported colors are used

TermHQ converts each VS Code color theme in the pack into its own format: the
terminal palette, the colors for the full workbench, and the extension's editor colors
and syntax rules. The result is written into your themes folder and marked with
where it came from.

Conversion fills in what real-world themes leave out, so secondary text remains
readable, panes stay distinct, buttons keep enough contrast, and focus never
disappears into the background. Comments in the source and themes that inherit
from another file inside the same extension are both handled.

An imported file keeps the extension's original colors in its `vscode` block,
so it benefits when TermHQ's converter improves: the next time themes are
listed, an older import is re-derived from them automatically. That also means
a hand edit to an imported file's `ui` or `terminal` block is replaced when the
converter next improves. To freeze a file exactly as you edited it, delete that
`vscode` block, which holds the extension's original color table and syntax
rules, and the converter leaves the file alone from then on. The editor
then takes its colors and syntax from the file's `ui` and `terminal` blocks, as
it does for a hand-made theme. Imports from before the source was saved have no
such block; **Update pack** in the Installed view re-imports them.

> **Open VSX only.** TermHQ does not use the Visual Studio Marketplace, whose
> terms of use restrict it to Microsoft products. Open VSX exists precisely so
> non-Microsoft tools have a legitimate source. Every download is one you chose;
> TermHQ redistributes nothing.

## File icons

File icon themes use the VS Code icon-theme format and install the same way,
from **Settings → Appearance → Manage icon packs → Marketplace & installed…**,
which opens the Marketplace on **Icon packs** — Material, Catppuccin and
vscode-icons among them, each under its publisher's license.
**Settings → Appearance → File icons** picks the active one, and it previews as
you browse just like the theme list does.

Manual installs work too: drop a VS Code-format icon theme folder into the
`icons/` directory and reopen Settings. SVG only. Icon themes affect the file panel, not the terminals.

## Resetting Appearance

Once anything on **Settings → Appearance** differs from how TermHQ ships — the
theme, the terminal theme, a background, the backdrop, the file icons or any
other row there — the page ends with a row counting the changes and a
**Reset Appearance** button. It names every setting it will put back and asks
first. Your themes, background pictures and icon packs stay installed, and
nothing outside Appearance is touched.
