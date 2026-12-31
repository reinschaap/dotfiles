# dotfiles

My Macs, managed with [chezmoi](https://chezmoi.io). This repository is public: secrets and names of
clients or private projects stay in 1Password and in local files that chezmoi doesn't manage.

## New Mac

1. Install [Homebrew](https://brew.sh), then:

   ```shell
   brew install chezmoi gh
   gh auth login && gh auth setup-git
   ```

2. Install 1Password, sign in, and turn on Settings → Developer → "Use the SSH agent". `~/.ssh/config` takes the
   SSH keys from there. Sign in to the App Store too.
3. Get the dotfiles and check what would change. chezmoi asks once for the name of this Mac (`macbook`,
   `macmini`), which picks its `Brewfile.<name>`:

   ```shell
   chezmoi init --source ~/Repos/dotfiles reinschaap
   chezmoi diff
   ```

4. Apply. This writes the dotfiles and installs what's missing from the Brewfiles:

   ```shell
   chezmoi apply
   ```

5. By hand, because these hold secrets or have their own installer:
   - `~/.zshrc.local`: tokens and test logins (`chmod 600`).
   - `~/.ssh/config.local`: private SSH hosts.
   - `~/.claude/private.md`: Claude instructions that name clients.
   - `~/.npmrc` and `~/.composer/auth.json`: registry tokens.
   - Commit signing; `git commit` fails without it. The MacBook uses GPG: on the old Mac, run
     `gpg --export-secret-keys --armor FED1091A51179C80`, move the result through 1Password and
     `gpg --import` it. The Mac mini uses an SSH key in 1Password, with `~/.config/git/allowed_signers` for
     checking signatures; a new key also goes in `dot_gitconfig.tmpl`.
   - [nvm](https://github.com/nvm-sh/nvm), which `.zshrc` loads from `~/.nvm`.
   - `gh extension install specsnl/gh-release-changes` and `gh extension install github/gh-skyline`.

## Every day

| What                         | Command                                                        |
|------------------------------|----------------------------------------------------------------|
| Change a file                | `chezmoi edit --apply <file>`, or edit it and `chezmoi re-add` |
| Manage another file          | `chezmoi add <file>`                                           |
| See what apply would change  | `chezmoi diff`                                                 |
| Pull and apply on other Macs | `chezmoi update`                                               |
| Scan for secrets             | `gitleaks dir ~/Repos/dotfiles --redact`                       |

`chezmoi apply` overwrites live edits you haven't re-added. `chezmoi re-add` skips templates (`*.tmpl`, such as
`.zshrc` and `.gitconfig`); edit those with `chezmoi edit`.

## Layout

chezmoi reads file names: `dot_zshrc` becomes `~/.zshrc`, `private_` makes a file readable only by me, `.tmpl` is
a template, and `run_` scripts run during `chezmoi apply`.

- **Homebrew:** [Brewfile](Brewfile) holds the command-line basics and the apps every Mac has;
  [Brewfile.macbook](Brewfile.macbook) and [Brewfile.macmini](Brewfile.macmini) add the rest per Mac. Nothing is
  upgraded or removed.
- **Differences per Mac:** templates check `.machine`. The Mac mini signs with SSH instead of GPG and skips Herd.
  [.chezmoiignore](.chezmoiignore) lists the files it keeps its own version of, such as the Claude Code, gh and
  Herdr settings.
- **Claude Code:** `CLAUDE.md` is managed. `settings.json` is only a starting point: the `create_` prefix makes
  chezmoi write it when it's missing and leave it alone after that, because the live file names private plugins.
- **Herdr:** `settings.json`, `keys.json`, my `links` mod and the `main-links` layout. The links themselves
  (`links.js`) are also `create_`. The rest ships with the app.
