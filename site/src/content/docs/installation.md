---
title: "Installation"
metaTitle: "Install TermHQ on Windows and macOS"
weight: 20
description: "Install TermHQ on Windows or macOS, what to expect from SmartScreen and Gatekeeper, and how updates work."
---

Download the build for your platform from the
[releases page](https://github.com/gAlexander77/termhq/releases/latest).

## Windows

Run the installer. TermHQ supports Windows 10 and 11.

Because builds are not yet code-signed with an Authenticode certificate,
SmartScreen shows a warning the first time you run an installer: *"Windows
protected your PC."* Choose **More info → Run anyway**. SmartScreen judges
each file separately, so the warning can reappear when you install a new
version — same two clicks. [Why the warnings →](#why-the-install-warnings)

There is nothing to install alongside it — no runtime, no separate terminal
components. TermHQ bundles its Windows console host to reduce differences
between Windows versions, including console bugs that can duplicate prompt
lines in full-screen tools. The system WebView and graphics drivers still
affect rendering, so identical behavior on every Windows build and hardware
combination is not guaranteed.

## macOS

Open the `.dmg` and drag TermHQ to Applications. Builds are for **Apple
silicon**; there is no Intel build.

From v0.2.3, the app bundle has an ad-hoc signature that macOS can verify for
integrity. It is not signed with an Apple Developer ID or notarized by Apple,
so Gatekeeper still requires approval. On current macOS (Sequoia and later),
use System Settings for the first launch:

1. Open TermHQ once. macOS says it *"could not verify this app is free of
   malware"* — dismiss the dialog (don't choose Move to Trash).
2. Open **System Settings → Privacy & Security**, scroll down to the Security
   section, and click **Open Anyway** next to the TermHQ message.
3. Confirm in the dialog that follows. From then on it opens normally.

On older macOS versions, **right-click → Open** still offers an "Open" button
directly. [Why the warnings →](#why-the-install-warnings)

### If v0.2.2 says TermHQ is damaged

Download **v0.2.3 or later** and replace the older TermHQ app in Applications.
The v0.2.2 macOS bundle had an incomplete code signature; v0.2.3 fixes that
packaging defect. Your settings and saved workspaces live outside the app and
are preserved when you replace it. Follow the approval steps above after
installing the new version.

## Why the install warnings

TermHQ does not yet use verified publisher certificates: the Windows installer
has no Authenticode certificate, and the macOS app uses an ad-hoc signature
without Apple notarization. The macOS signature seals the app's contents but
does not establish an Apple-verified publisher identity. That is why explicit
approval is still required even when the bundle passes signature verification.

Two things worth knowing in the meantime:

- **Download only from this site or the
  [releases page](https://github.com/gAlexander77/termhq/releases/latest)** —
  every build is published from an exact tagged commit, so a version always
  means the same code.
- **If a downloaded installer vanishes**, an antivirus false positive is the
  likely cause — unsigned binaries occasionally trip them. The file on the
  releases page is unchanged; restore it from quarantine or re-download.

## Linux

Linux support is pending.

## Voice dictation

Dictation runs on local speech models: transcription happens on your own
machine.

The installers ship **without a speech model**, which is most of why they are
small. The first time you want voice, open **Settings → Voice** and download a
model — one click, a progress bar, done. Until then there is no mic button and
nothing voice-related runs: nobody gets handed a hundred-megabyte AI download
they did not ask for. On macOS the first recording asks for microphone
permission, as any app does.

Thirteen models are offered, from a quick 78 MB English-only one to a 1.6 GB
multilingual one — each labeled with its size and language coverage, two of them
marked **Recommended**, and the panel links the sources they come from. Models can
be switched, deleted, or re-downloaded at any time, they survive app updates, and
you can import a compatible model of your own instead.
[Choosing a speech model](/docs/dictation/#choosing-a-speech-model) compares them.

Dictation listens in **English** by default. **Settings → Voice** has a
language dropdown with fifteen more, plus an auto-detect option that lets a
multilingual model identify the language per recording.

How dictation works day to day — the mic button, the chord, Hold to talk, where
the words land — is on the [Dictation](/docs/dictation/) page.

## Where TermHQ keeps its files

Settings, themes, saved workspaces and a log file live in a per-user
configuration directory, along with the pictures and videos you add as
backgrounds (`backgrounds/`) and your saved SSH profiles and recent
connections (`ssh-profiles.json`, which never holds a password or a key):

| Platform | Path |
|---|---|
| Windows | `%APPDATA%\dev.termhq.app` |
| macOS | `~/Library/Application Support/dev.termhq.app` |
| Linux | `~/.config/dev.termhq.app` |

If `config.json` there ever cannot be read — a typo in a hand edit, say —
TermHQ keeps a copy of it named `config.json.broken-` plus the time in UTC,
such as `config.json.broken-2026-09-23T101500Z`, starts with default settings,
and shows a notice with the reason and a button that opens the folder.

## Updating

TermHQ checks for a new release on its own — shortly after launch and every
six hours while it runs — and **never installs one on its own**. A new version
shows up as a chip in the status bar that names it. Its card opens over the
chip once, when the version is found, with **Update and restart**, **Not now**
and a link to what changed; after that it waits behind the chip, one click
away. **Not now** or <kbd>Esc</kbd> puts the card back, and the chip stays until
you install that version or a newer one replaces it.

The same offer is in **Settings → About**, with **Update and restart** and
**Check now**. About lists the new version's changes, grouped as Added, Changed
and Fixed, when its release notes carry them, and otherwise links to the
[changelog](/changelog/). Before v0.3.5 the offer was a toast at the bottom
left with a Later button, and its settings were under Settings → General →
Updates, so the update to v0.3.5 is offered that way.

What the click does, in order: the release is downloaded and its signature
checked; any editor with unsaved changes asks you to save or discard, the same
protection as closing the window; if terminals are running in any workspace,
TermHQ asks **Update and restart now?** and says how many will end; other
TermHQ windows are asked to close and take the same card; then TermHQ closes,
the installer runs, and TermHQ reopens in the workspace you were in.

On Windows, updates started from **v0.2.13 or later** run the installer
silently, without setup screens or a separate installer progress window.
The download progress, save prompts and running-terminal confirmation still
appear in TermHQ. Opening a downloaded installer directly still shows its
normal setup screens. The macOS update flow is unchanged.

The unsaved-work check happens **after the download**, so it includes edits you
made while waiting. It lists each unsaved file with its folder. Choose the save
button, which counts the files (*Save 3 & update*), **Update without saving**,
or **Cancel**. While it saves, the button counts through the files; a file that
cannot be written keeps the question up with its reason, and the button becomes
**Try again** for what is left. If another window remains open, check it for a
save prompt, close it when ready, and try the update again. TermHQ does not
force it closed.

The terminals question counts every workspace, not only the window you clicked
in, because the restart ends the shells in all of them, along with the commands
and agents running there. **Cancel** has focus, so <kbd>Enter</kbd> alone backs
out; **Update and restart** goes ahead.

Update signatures verify that the download comes from TermHQ. They are separate
from the operating system's installer certificates, so the installation warnings
described above may still appear.

**Your shells restart.** The layout, working directories, titles and the stash
all come back; commands and agents that were running in those panes are
stopped. The card says so before you click. At the next launch the agents are
offered back in their terminals
([Agents after a restart](/docs/agents/#agents-after-a-restart)). Your configuration directory is
never touched by an update: settings, themes, keyboard shortcuts, favorites,
saved workspaces, backgrounds, SSH profiles and speech models all stay exactly
as they were.

If a download fails or its signature does not verify, nothing is installed and
the app stays as it was. The chip turns to **Update failed**, and its card says
what happened and the one thing to do: **Try again**, or **Download again** for
a download that did not verify. **What the system said** unfolds the error text
for a bug report. A dropped download starts over; there is no resume. Turn
**Check for updates automatically** off in **Settings → About** and **Check
now** becomes the only way to look. Installing over the top from a downloaded
release works too, and leaves the configuration directory alone just the same.

Updating from v0.3.5 or later, the first window to open on the new version says
so in a small card where the offer was, with **What's new**. It fades away by
itself after a few seconds; hovering it holds it.

If TermHQ cannot save the workspace, installation stops before shutting down
your shells. If the installer fails after the shells have stopped, the app
reports the failure and restores the ability to open terminals for recovery.
Previously running commands have still stopped; check your work before retrying.

### An older version says another window is still open

Versions before **v0.2.13** can mistake terminal connections for extra TermHQ
windows and refuse an update even after the other windows are closed. The fix
is included in v0.2.13, but the older installed copy still handles the update
to that version.

If no other window is waiting for you to save, finish any running commands or
agents, save your files and close TermHQ. Download the latest installer from
the [download page](/download/) and install it over your existing copy. Your
settings and saved workspaces are preserved; previously running commands
will need to be started again. Later updates use the corrected window count.

## Uninstalling

If you installed the `termhq` command, choose **Remove from PATH** in
**Settings → General → Desktop integration** first; uninstalling leaves that
entry behind. Then use the platform's normal uninstall route. The configuration directory above is
left in place; delete it by hand if you want TermHQ's settings, themes, saved
workspaces, backgrounds and SSH profiles gone too.
