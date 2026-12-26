# Four Lines Industries — website

Marketing site for Four Lines Industries LLC (UAE): heavy industrial engineering,
trailers, storage tanks, enclosures and rental. One page: a full-screen hero that
switches between the four divisions, the selected division's sections, a divisions
panel and the footer.

- **Live (production):** https://fourlines-henna.vercel.app
- **Repo:** `origin` = github.com/coderhisham/fourlines (push here), `upstream` = github.com/modamaan/fourlines
- **Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 5, Tailwind CSS v4, GSAP, Lenis, lucide-react

## Quick start

```bash
nvm install && nvm use        # Node 26 (from .nvmrc)
corepack enable               # pnpm 12.18 (pinned in package.json)
pnpm install
pnpm dev                      # http://localhost:3000
```

Setting up a fresh Mac (or after a reinstall)? Follow [docs/new-mac-setup.md](docs/new-mac-setup.md).

## Commands

| What | Command |
| --- | --- |
| Dev server | `pnpm dev` |
| Production build | `pnpm build` |
| Lint | `pnpm lint` |
| Type check | `pnpm exec tsc --noEmit` |
| Deploy to production | `vercel deploy --prod` (see below) |
| Rebuild product cut-outs | `scripts/assets/build-cutouts.sh "<Four Lines (1).pdf>"` |

## Deploying

The Vercel project (`fourlines`) is **not** connected to GitHub, so pushing does
not deploy. Deploy from the CLI after committing and pushing:

```bash
pnpm build                    # catch errors locally first
vercel deploy --prod --yes
vercel ls fourlines           # newest Production row should be "Ready"
```

The CLI needs a one-time `vercel login` and `vercel link` (pick the existing
`fourlines` project) on each machine; the link lives in the ignored `.vercel/`
folder. `.vercelignore` keeps `docs/` and local brand-kit files out of uploads.

## Documentation

| File | For |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Code conventions, architecture map, rules (read before coding; AI agents read it too) |
| [docs/new-mac-setup.md](docs/new-mac-setup.md) | Backup checklist before wiping a Mac, and full setup after |
| [docs/CONTENT-AND-ASSETS.md](docs/CONTENT-AND-ASSETS.md) | Where the copy, colours and product photos come from; how the cut-outs are made |
| [docs/DEV-NOTES.md](docs/DEV-NOTES.md) | Known dev-server issues, testing and screenshot recipes, performance lessons |
| [docs/superpowers/](docs/superpowers/) | Design spec and plan for the hero thumbnail hand-off |
