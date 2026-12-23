---
title: "Dictation"
metaTitle: "Local voice dictation with Whisper — TermHQ"
weight: 62
description: "Talk into a terminal, a text field or a web page: on-device transcription with a local speech model, started from a button, a chord, or a held key."
---

TermHQ types what you say into a terminal, into one of its own text fields, or
into a text field on a web page in a browser pane.
Transcription happens on your own machine, on a speech model you download
once — nothing is sent anywhere, which matters for a terminal sitting in front
of proprietary source. It exists because prompts to coding agents are long and
typing them is the slow part, but it works at any shell prompt.

## Before the first word

The installers ship without a speech model, so a fresh install shows no mic
button at all. Open **Settings → Voice**, download a model (or import one you
already have), close Settings, and the button appears in the title bar. The
panel says at the top whether dictation can run on this build and whether a
model is ready, before it offers anything to download.
[Choosing a speech model](#choosing-a-speech-model) has the models and their
sizes; **Test microphone** in the same panel plays a few seconds back through
the exact capture path dictation uses, so a silent microphone is found before
any words are spent on it.

The speech models are one list, which **All**, **ONNX** and **Whisper** above it
narrow to one kind. Choose a downloaded one to use it; on one that
isn't here yet, press <kbd>Enter</kbd> or its **Download** button, and its own
row fills as it downloads, saying how much is done and how long is left. A
model you download becomes the one dictation uses. <kbd>Delete</kbd>, or a
row's delete button, asks in the row, saying how much space it frees.

Keep Settings open while a model downloads: closing it cancels the download.
Press <kbd>Esc</kbd>, click its close button or click outside it mid-download and
TermHQ asks first — **Keep downloading**, or **Close and cancel it**. With the
keyboard in the model list, <kbd>Esc</kbd> cancels the download itself.

Linux support is pending.

## Three ways to start

- **The mic button** in the title bar. Click to start, click again to stop. The
  words go to the focused terminal, or to the text field you were typing in
  when you clicked.
- **The chord**, <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>Space</kbd> on every
  platform — the one shortcut that does not move to <kbd>⌘</kbd> on macOS,
  because <kbd>⌘</kbd>+<kbd>Alt</kbd>+<kbd>Space</kbd> is Finder's search. It
  works in a terminal, in TermHQ's own text fields, and over a web page in a
  browser pane.
- **Hold to talk**, off by default. Turn it on under **Settings → Voice** and
  holding the space bar in a terminal for a moment starts dictating; let go and
  it transcribes — the gesture Claude Code's own dictation uses, here for every
  program. Space is typed as soon as you press it; a hold takes that space
  back with one Backspace when recording starts. A quick tap does not wait
  for you to release the key before it appears.

Stopping — a second click, the chord again, or letting go of the held key —
sends the recording to the model. The button and the chord stop a recording even
if you have clicked into another terminal, an editor or a text field since. The
exception is ultra focus, which hands the chord to the terminal — use the button
there. A
recording under 0.4 seconds is dropped rather than transcribed.

If a longer recording contains no recognized speech, TermHQ says **No speech
detected**, without treating it as a transcription failure. Speak before
releasing the key, or check the level with **Settings → Voice → Test
microphone**.

## The key you hold

Space is the default because it is the key Claude Code uses, and that is also
its cost: while Hold to talk is on, holding the space bar inside Claude Code
starts TermHQ's dictation instead of Claude Code's. If you want both, give
TermHQ's a key of its own. **Settings → Voice → Hold key** shows the current
key; click it and press the one you want — any single key, a modifier such as
Right Ctrl included, which is the classic push-to-talk key. <kbd>Esc</kbd>
keeps the current one. A quick tap of the key still does what it normally does:
a character key types its character, a modifier or function key tapped alone
does nothing.

The hold is not a shortcut in the usual sense — it is a hold, not a chord — so
it lives in **Settings → Voice** rather than in **Settings → Shortcuts**.

## Where the words land

In a terminal, the transcript is typed into the terminal you started dictating
in, not into whichever pane happens to be focused when the model finishes. Start
in one pane, click into the next while it records or transcribes, and the words
still arrive in the first. Dictate twice into the same prompt without typing in
between, and the second lands after a space so the two do not run together.

In a text field — the commit box, a search box, a browser pane's address bar —
the words go in at the cursor, replacing any selected text, with a space in
front where they would otherwise run into the word before. The field takes them
as if you had typed them.

On a web page in a browser pane, the words go into the text field the page had
focused when you started — a search box, a comment form, a chat input —
typed through the page's own editing, so the site sees ordinary typing and its
own undo takes them back. They go where you started even if you click
elsewhere while they are being transcribed, with a space in front where they
would otherwise run into the word before. A page with no text field focused
has nothing to type into, and dictation says so before the microphone opens.

Anywhere else there is nothing to type into: an editor, a terminal whose shell
has ended. There dictation does not start. The mic button says
**Nothing to dictate into** in the status bar, and the chord goes on to the pane
like any shortcut with nothing to do.

Nothing is submitted for you. The words appear at the prompt as if typed, and
<kbd>Enter</kbd> is yours to press — read them first.

Dictation goes directly to its destination. The large-paste and multi-line
paste questions do not interrupt it.

## Into other applications (preview)

Turn on **Settings → Voice → Pop-out dictation (Preview)**, and a right-click on
the mic button, or <kbd>↓</kbd> with the keyboard on it, offers **Pop out
dictation**: a small bar that stays on top of other windows, in your theme and
interface scale. It opens under the title bar; drag it wherever you like.

Its mic starts and stops a recording. While it records, the bar shows the level
and the time, and says whether the words have a text field to go to or will be
kept for you to copy. When they arrive, they are typed into that field, and the
bar shows what it heard, with **Copy**. If they could not be typed, the bar opens
to the whole text and says why.

## The mic button shows it

The mic button says what dictation is doing, wherever you started it from:

- While the microphone opens, a ring turns around it. Click the button then to
  cancel.
- While you record, it becomes a stop button, with a live waveform and the
  recording time beside it. A waveform that stays flat means it hears nothing;
  hover it and it asks whether the mic is muted.
- While the model transcribes, three lines fill in on the button, beside a
  steady *Transcribing* label.
- Once the terminal, text field or page has taken the words, a check shows for
  a moment. You can start the next recording straight away. A canceled or
  silent recording gets no check.
- When dictation fails, a warning mark shows, with *Dictation failed* beside
  it.

What the button shows grows to its left, so the button itself stays where it
is, under your pointer for the click that stops it. With **Settings →
Appearance → Animate panes** off, or reduced motion in your system settings,
the ring and the lines hold still, and the waveform still follows your voice.

## The cursor shows it

While a recording is aimed at a pane, that pane's cursor becomes a block that
shows what is happening. Recording: a bar inside the cell rises with your
voice — gray in a quiet room, cycling through color the moment it hears you,
tuned so a quiet microphone still swings most of the cell. Transcribing: a
chrome block with the light traveling upward, while the mic button shows its
own transcribing state. The block follows the cursor as the shell moves it and
disappears the moment the words land.

Reduced-motion settings still the animations and keep the block.

## When it fails

A dictation that cannot finish says why in a notice over the window's bottom
right corner, with the fix beside it in a few words. Hover it for the whole
reason:

| The notice says | What to do |
|---|---|
| The microphone is blocked | Allow microphone access for TermHQ in the system's privacy settings, then try again. |
| No microphone was found | Plug one in, or pick another in **Settings → Voice**. |
| The microphone is busy | Another app may be holding it — close that app, then try again. |
| The microphone could not be opened | The hover text carries the system's own reason. |
| No speech model is installed | Download one in **Settings → Voice**. |
| No speech detected | Speak before you stop, or check the level with **Settings → Voice → Test microphone**. |
| No terminal was left to type into | The pane closed while your words were being transcribed. The hover text has what you said. |
| Transcription failed | The hover text carries the speech engine's own error. |

At the same time, the mic button shows its warning mark for a moment, with
*Dictation failed* beside it.
The notice has a line along its foot that runs out, and leaves after 8 seconds;
hover it to hold it.

## Choosing a speech model

**Settings → Voice** offers thirteen models, and every one runs on your own
machine. Start with a **Recommended** one:

| Model | Download | Languages | Good for |
|---|---|---|---|
| `parakeet-tdt-0.6b-v3` *(recommended)* | 672 MB | 25 European languages | Most people: quick, accurate and punctuated |
| `moonshine-tiny-en` | 124 MB | English | The quickest, for short dictation |
| `moonshine-base-en` | 287 MB | English | Sharper than tiny, and still very quick |
| `canary-180m-flash` | 207 MB | English, Spanish, German, French | Punctuated dictation; slower on long recordings |
| `sense-voice-small` | 240 MB | English, Chinese, Japanese, Korean | Quick and punctuated |
| `tiny.en` | 78 MB | English | Short commands; the roughest |
| `base.en` | 148 MB | English | Everyday dictation |
| `small.en-q5_1` | 190 MB | English | Sharper than base, at a similar size |
| `small.en` | 488 MB | English | Long sentences; slower |
| `large-v3-turbo-q5_0` *(recommended)* | 574 MB | About 99 | Close to the best Whisper, at a third of the size |
| `large-v3-turbo-q8_0` | 874 MB | About 99 | Close to the full Turbo, at about half the size |
| `large-v3-q5_0` | 1.1 GB | About 99 | Noisy or accented speech; the slowest |
| `large-v3-turbo` | 1.6 GB | About 99 | The full-size Turbo |

The first five are **ONNX** models and the rest are **Whisper** models. The engine
for Whisper comes with TermHQ. The ONNX models share one called
[sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx), between 30 and 64 MB
depending on your computer, which downloads with the first of them. TermHQ checks
it against a known checksum before using it, and **Remove** under the list deletes
it again.

To use a model of your own, choose **Import Whisper (.bin)…** for a file
whisper.cpp can load, or **Import ONNX folder…** for the folder of a sherpa-onnx
model.

## Language

Dictation listens in English by default. **Settings → Voice → Dictation
language** offers fifteen more and an auto-detect option that lets a
multilingual model identify the language per recording; models labeled
*English only* stay English whatever this says, and the panel warns you when the
model you use doesn't cover the language you picked. Models can be switched, deleted
or re-downloaded at any time, and they survive updates.

When something is wrong — no button, a flat waveform, the wrong words — see
[Troubleshooting](/docs/troubleshooting/#dictation-does-nothing).
