# Four Lines Industries - Claude Guidelines

All project guidelines, tech stack specifications, commands, and rules are maintained in [AGENTS.md](AGENTS.md).
Setting up a new or reinstalled Mac: [docs/new-mac-setup.md](docs/new-mac-setup.md).

## Quick Reference
- **Stack**: Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS v4 (`@theme`), GSAP, `lenis`.
- **Toolchain**: Node 26 (`.nvmrc`), pnpm 12.18.0 via Corepack (`packageManager`).
- **Commands**:
  - Dev: `pnpm dev`
  - Build: `pnpm build`
  - Lint: `pnpm lint`
  - Type Check: `pnpm exec tsc --noEmit`
  - Deploy: `vercel deploy --prod --yes` (no GitHub integration)
- **Key Rules**:
  - Always add `"use client";` to interactive/animated components.
  - Filter `null` refs before animating with GSAP: `targets.filter(Boolean)`.
  - Always include `sizes` prop on Next.js `<Image fill ... />`.
  - Guard flex/grid children against blowout with `min-w-0`.
  - Never import `@studio-freight/lenis`; import `Lenis` from `"lenis"`.
  - Division section content lives in `src/lib/divisionContent.ts`; components are shared.
  - After replacing a file in `public/images`, clear `.next/dev/cache/images`.

Content sources and the cut-out pipeline: `docs/CONTENT-AND-ASSETS.md`. Gotchas and testing recipes: `docs/DEV-NOTES.md`.
