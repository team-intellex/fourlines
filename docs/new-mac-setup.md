# Setting up Four Lines on a new or reinstalled Mac

Use this when the machine is being wiped (clean macOS install) or replaced.
Part 1 is what to save **before** wiping; part 2 rebuilds the project on the
new system; part 3 checks it works.

The code itself is safe on GitHub. What is not in git has to be copied off by
hand, or it is gone.

---

## 1. Before you wipe the old Mac

### 1.1 Push everything

```bash
cd ~/ProjectFiles/Coding/fourlines
git status                      # must show nothing to commit (apart from the PDFs below)
git log origin/main..main       # must print nothing: every commit is pushed
git branch -vv                  # every branch should track an origin/… branch, none "ahead"
git stash list                  # must be empty, or the stashes are lost
```

Commit and `git push` anything that shows up, including `scripts/` and the
notes in `docs/` if they are not in git yet. Push other branches with
`git push origin <branch>`.

### 1.2 Copy off the files that are not in git

| What | Where | Why it matters |
| --- | --- | --- |
| Company profile deck | `docs/Four Lines (1).pdf` (24 MB) | Source of every division's copy, product lists and product photos (`src/lib/divisions.ts`, `src/lib/divisionContent.ts`). |
| Design mock + branding sheet | `docs/fourlines demo.pdf` (7 MB) | Source of the layout, navbar and brand colours (last page). |
| Brand kit, if you have it | `brand-kit/`, `brand-kit.zip` | Logo and icon masters (ignored by git and by Vercel). |
| Claude Code memory | `~/.claude/projects/-Users-<you>-ProjectFiles-Coding-fourlines/memory/` | Notes Claude keeps between sessions (hero probe method, company deck summary). |
| Environment files, if any are added later | `.env*` | Ignored by git. None exist today. |

Put them on an external drive or in cloud storage, **not** inside the repo
folder on the old Mac.

You do **not** need to save `node_modules/`, `.next/`, `.playwright-mcp/`,
`tsconfig.tsbuildinfo`, `next-env.d.ts` or `.vercel/`: they are all
regenerated (see 2.6 for `.vercel/`).

### 1.3 Note your accounts

You will sign in again to: GitHub (push access to `coderhisham/fourlines`),
Vercel (the `fourlines` project) and Claude Code. Make sure you know those
logins, and have 2FA codes to hand.

---

## 2. On the new Mac

Commands assume Apple silicon and the default zsh shell.

### 2.1 Command line tools and Homebrew

```bash
xcode-select --install          # git, clang; accept the dialog
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
# then run the two "Next steps" lines the installer prints, to put brew on PATH
brew install gh                 # GitHub CLI
```

### 2.2 Clone the repo

Clone to the **same path** as before, `~/ProjectFiles/Coding/fourlines`.
Claude Code files its memory under the project's absolute path, so the same
path lets it find the memory you restore in 2.5.

```bash
gh auth login                   # GitHub.com → HTTPS → log in with a browser
mkdir -p ~/ProjectFiles/Coding && cd ~/ProjectFiles/Coding
gh repo clone coderhisham/fourlines
cd fourlines
git remote add upstream https://github.com/modamaan/fourlines.git
git fetch --all
git remote -v                   # origin = coderhisham (your fork), upstream = modamaan
```

### 2.3 Node (via nvm) and pnpm

The repo pins Node in `.nvmrc` and pnpm in `package.json` (`packageManager`),
so install the managers and let them pick the versions:

```bash
brew install nvm
mkdir -p ~/.nvm
# add to ~/.zshrc, then open a new terminal:
#   export NVM_DIR="$HOME/.nvm"
#   [ -s "$(brew --prefix nvm)/nvm.sh" ] && . "$(brew --prefix nvm)/nvm.sh"

cd ~/ProjectFiles/Coding/fourlines
nvm install                     # reads .nvmrc (Node 26)
nvm alias default 26
npm install -g corepack         # Node 25+ no longer bundles Corepack
corepack enable                 # provides pnpm at the version in package.json
pnpm -v                         # first run downloads pnpm 12.18.0; answer Y if asked
```

### 2.4 Install dependencies and restore the PDFs

```bash
pnpm install
```

`pnpm-workspace.yaml` already allows the one native build script the project
needs (`unrs-resolver`), so there is nothing to approve.

Copy the two PDFs back into `docs/` (and `brand-kit/` back to the repo root,
if you had it). They stay out of git and out of Vercel uploads
(`.vercelignore`).

### 2.5 Restore Claude Code

Install Claude Code and the VS Code extension, sign in, then copy the saved
`memory/` folder back to
`~/.claude/projects/-Users-<you>-ProjectFiles-Coding-fourlines/memory/`
(start one Claude Code session in the repo first so the folder exists).
`CLAUDE.md` and `AGENTS.md` come with the repo.

### 2.6 Re-link Vercel (only if you deploy from this machine)

```bash
pnpm dlx vercel login
pnpm dlx vercel link            # pick the existing "fourlines" project; recreates .vercel/
```

### 2.7 Asset scripts (only to re-cut product photos)

`scripts/assets/` rebuilds the Storage, Enclosure and Rental product cut-outs
from the company deck. Needs the Command Line Tools from 2.1 (`swift`),
macOS 14 or later (Vision foreground masks) and:

```bash
pip3 install pillow numpy
scripts/assets/build-cutouts.sh "docs/Four Lines (1).pdf"
```

Restore the deck PDF first. Details: [CONTENT-AND-ASSETS.md](CONTENT-AND-ASSETS.md).

---

## 3. Check it works

```bash
pnpm exec tsc --noEmit          # no output = no type errors
pnpm lint                       # no errors
pnpm build                      # production build succeeds
pnpm dev                        # open http://localhost:3000
```

On the page, check:

- the hero loads with the "FOUR LINES" watermark in Handel Gothic (if it shows
  in a plain font, `public/fonts/` is missing);
- the menu button opens the side menu and the hero narrows beside it (desktop);
- picking a division changes the hero and the sections below it.

`pnpm dev` may rewrite the Next.js block at the top of `AGENTS.md`. That is
expected; commit it or leave it.

---

## Toolchain reference

| Tool | Version | Pinned in |
| --- | --- | --- |
| Node | 26 | `.nvmrc` |
| pnpm | 12.18.0 | `package.json` → `packageManager` (via Corepack) |
| Next.js | 16.3.6 | `package.json` |
| React | 19.2.8 | `package.json` |
| TypeScript | 5 | `package.json` |
| Tailwind CSS | 4 | `package.json` (configured in `src/app/globals.css`) |
