# TermHQ privacy

Your terminals, editor, and voice transcription run on your machine. There is
no TermHQ account.

## What TermHQ sends on its own

Three things use the network without you asking. All three are on by default,
and you can turn each one off.

| What | Goes to | Where to turn it off |
|---|---|---|
| Startup report | `api.termhq.dev` | **Settings → General → Privacy → Send startup reports** |
| Update check | GitHub | **Settings → About → Check for updates automatically** |
| Committer pictures | GitHub or Gravatar | **Settings → Git → Committer pictures in History** |

### Startup report

Each time TermHQ starts, it sends your operating system and TermHQ version.
This helps estimate how many people use TermHQ. Like most web services, our
server keeps a traffic log of these requests, including IP address and
approximate location.

It does not include a device or installation ID, hardware details, terminal
content, file names, or workspace data.

You can turn it off at any time in **Settings → General → Privacy → Send
startup reports**. That stops future reports but does not delete earlier ones.

### Update check

TermHQ looks for a new release on GitHub shortly after it starts and every six
hours while it runs.

### Committer pictures

Git History shows pictures for commit authors. For a GitHub noreply address,
TermHQ asks GitHub for the picture. For other addresses, it sends Gravatar a
SHA-256 hash of the email address, not the address itself. Pictures are saved
on your machine after the first download.

## What happens when you use a feature

- **Coding agents** such as Claude Code and Codex use their own services,
  accounts, and privacy policies.
- **Browser panes** connect to the sites you open.
- **Themes and icons** download from [Open VSX](https://open-vsx.org/) when you
  install them.
- **Voice dictation** is transcribed on your machine. Speech models and the
  software that runs them download only when you ask.
- **SSH and remote workspaces** connect to the computers you choose, and
  terminal content travels between them.
- **Git** connects to your remotes when you fetch, pull, or push. Background
  fetching is off unless you turn it on.

## The website

[termhq.dev](https://termhq.dev) uses GoatCounter to count visits without
cookies. It also uses Google Analytics. Visitors in regions covered by GDPR,
judged by their browser's time zone, are asked first.

## Questions

[Open an issue](https://github.com/gAlexander77/termhq/issues) with any privacy
question. Issues are public, so leave out personal information.
