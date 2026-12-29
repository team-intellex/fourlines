<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Four Lines Industries - Project Rules & Guidelines

## 1. Project Overview & Brand Identity
- **Company**: Four Lines Industries LLC (UAE)
- **Industry**: Heavy industrial engineering, manufacturing, custom storage tanks, offshore containers, and trailers.
- **Design Aesthetic**: "Cinematic Industrial". The website must feel extremely premium, high-tech, and robust (Apple-like product quality with industrial weight).
- **Core Colors**: White page with brand blue (`--color-brand`, `#0444fd`) UI accents. Division colours come from the branding sheet: Mobility `#250c78`, Storage & Process `#cbe635` (text on white: `#5f6f0a`), Enclosure & Systems `#0b7328`, Rental & Service `#ec642a`. See `docs/CONTENT-AND-ASSETS.md`.
- **Typography Tokens**:
  - `font-display` (Handel Gothic, one weight, usually uppercase): page titles (`TITLE`), section headings (`DISPLAY`), division names, big numbers.
  - `font-tertiary` (Inter): everything else: small headings (600), body copy (400), labels and buttons (500 to 600).
  - `font-handel`: the same Handel Gothic, for the logo and the menu.
  - These are the client's two typefaces. Don't add others.

## 2. Tech Stack & Dependencies
- **Framework**: Next.js 16.3 (App Router with Turbopack).
- **React**: React 19.
- **Language**: TypeScript 5 (Strict mode).
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss` + `@theme` in `src/app/globals.css`).
- **Animation**: `gsap` (Core & ScrollTrigger for scrubbing/pinning).
- **Smooth Scrolling**: `lenis` (v1.3+, imported as `import Lenis from "lenis"`).
- **Icons**: `lucide-react`.
- **Toolchain**: Node 26 (`.nvmrc`), pnpm 12.18.0 via Corepack (`packageManager` in `package.json`). New or reinstalled Mac: follow `docs/new-mac-setup.md`.

## 3. Commands
- **Dev Server**: `pnpm dev` (starts Next.js Turbopack dev server)
- **Production Build**: `pnpm build`
- **Lint**: `pnpm lint` (ESLint 9 + Next.js core web vitals + TypeScript)
- **Type Check**: `pnpm exec tsc --noEmit`
- **Deploy**: `vercel deploy --prod --yes` (the Vercel project is not connected to GitHub; pushing does not deploy)

## 4. Project Architecture & Map
```
src/
├── app/
│   ├── globals.css      # Tailwind v4 @import, @theme tokens, Lenis base rules, desktop side-menu push
│   ├── layout.tsx       # Root layout: Handel Gothic/Inter (files in app/fonts, never next/font/google), metadata, LenisProvider & Navbar
│   ├── page.tsx         # Home page: the components/home/ sections, then Footer
│   ├── manifest.ts      # Web app manifest; icon.png / apple-icon.png / favicon.ico / *-image.png are file-based metadata
│   ├── divisions/[division]/        # Division page: HeroSection, DivisionSections, Footer
│   ├── contact/                     # Contact page: ContactHero (with ContactForm), ContactDirect, Footer
│   ├── about/                       # About page: AboutHero, AboutStory, AboutPlace, AboutStandards, AboutDivisions, Footer; its text is in lib/about.ts
│   ├── products/                    # All products: ProductCatalogue (filter + search), Footer
│   ├── products/[division]/[slug]/  # Product page: ProductScreen, Footer
│   └── sitemap.ts, robots.ts        # Built from the same data; demo products are left out
├── components/
│   ├── home/            # Scroll-animated home sections; motion.tsx has the shared GSAP hooks
│   │   ├── HomeHero.tsx          # Dark hero; set HERO_VIDEO to the background film
│   │   ├── DivisionLines.tsx     # Four lines draw down the page to the divisions accordion, which then opens
│   │   ├── DivisionStack.tsx    # Phones/tablets: the four lines turn off into stacked division cards
│   │   ├── Equipment.tsx         # Featured trailer + four product cards
│   │   ├── BlueprintToBuilt.tsx  # Sticky section: line drawing becomes the real photo
│   │   └── StartJob.tsx          # Four division links
│   ├── product/         # ProductScreen (full-screen page), ProductPath (Division / Category / Product bar), ProductPicture
│   ├── Navbar.tsx       # Glass navbar: hides on scroll down, returns on scroll up; its desktop menu pushes the whole page
│   ├── PhoneMenu.tsx    # Full-screen menu on phones and tablets (desktop keeps the side menu in Navbar)
│   ├── HeroSection.tsx  # Four-division hero: FLIP thumbnail hand-off, rotating card shape, FOUR LINES watermark
│   ├── division/        # Sections below the hero; they follow the hero's active division
│   │   ├── DivisionSections.tsx  # Listens for DIVISION_EVENT, renders the sections for the active division
│   │   ├── DivisionIntro.tsx     # "Your Cargo. Our Mobility."-style intro, filled from divisionContent.ts
│   │   ├── DivisionSolutions.tsx # "Our wide range of solutions" product grid of cut-outs (4 or 3 columns)
│   │   └── DivisionsPanel.tsx    # Four colour-panel divisions accordion
│   ├── Footer.tsx       # Light footer: division links, socials, CTAs, giant FOUR LINES wordmark
│   └── LenisProvider.tsx# Lenis smooth scroll (+ anchors) and the scrollToTarget() helper
├── lib/
│   ├── catalogue.ts     # The picture cards on the All Products page, in order
│   ├── products.ts      # Every product: photos with part labels (`callouts`), specs and versions
│   ├── seo.ts           # pageMeta(), SITE_URL, organisation and breadcrumb data
│   ├── contact.ts       # Phone, email, address, map (empty until supplied) and contactPath()
│   ├── useSiteNav.ts    # goTo() / pickDivision(): scroll on this page or change page
│   ├── divisions.ts       # Division data (colours, taglines, products) + DIVISION_EVENT / selectDivision()
│   └── divisionContent.ts # Per-division section content: intro copy/image, highlight pills, product grid, accent theme
public/
├── fonts/               # Original Handel Gothic files; the site loads app/fonts/HandelGo.woff2
└── images/              # Hero/product photography; <division>/ holds deck photos + cutouts/ (transparent PNGs)
docs/                    # Setup, content sources, dev notes; the client PDFs live here untracked
```

To add or change a division's sections, edit `src/lib/divisionContent.ts`;
the components are shared by all four divisions.

More docs: `README.md` (commands, deploy), `docs/new-mac-setup.md`,
`docs/CONTENT-AND-ASSETS.md` (copy/colour/photo sources),
`docs/DEV-NOTES.md` (dev-server gotchas, testing recipes).

## 5. Engineering Conventions & Code Rules
- **Client vs Server Components**: Mark any component using hooks (`useState`, `useEffect`, `useRef`) or GSAP with `"use client";`. Keep page containers lightweight.
- **Tailwind CSS v4 Configuration**:
  - Configuration is in `src/app/globals.css` using the `@theme` directive.
  - Do NOT create a `tailwind.config.js`.
- **GSAP Animation Best Practices**:
  - Filter out `null` references before animating: `[refA.current, refB.current].filter(Boolean)`.
  - Always register ScrollTrigger before use: `gsap.registerPlugin(ScrollTrigger)`.
  - Use `gsap.context()` inside `useEffect` and invoke `ctx.revert()` in the cleanup return, or cleanly clear intervals/timeouts to avoid Next.js Fast Refresh leaks.
- **Images & Media**:
  - Store all imagery in `public/images/`.
  - When using `<Image fill ... />`, always supply the `sizes` prop (e.g., `sizes="(max-width: 768px) 100vw, 50vw"`).
  - Use `priority` on above-the-fold images (e.g. Hero backgrounds).
- **Mobile Responsiveness**:
  - Add `min-w-0` to flex and grid children to guard against layout blowout.
  - Display headings must use `break-words` and scale smoothly (`text-3xl sm:text-5xl lg:text-7xl`).
- **JSX Entities**: Always escape apostrophes and quotes (`&apos;`, `&ldquo;`, etc.).

## 6. Boundaries & Prohibitions
- Never import `@studio-freight/lenis` (use `lenis`).
- Never introduce generic UI component libraries (shadcn, MUI) that clash with the bespoke "Cinematic Industrial" aesthetic.
- Never remove the Next.js agent rules comment block at the top of this file.
- Always verify changes with `pnpm exec tsc --noEmit` and `pnpm lint`.

## 7. Canonical Component Pattern
```tsx
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function IndustrialCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const targets = [titleRef.current].filter(Boolean);
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative p-6 bg-[#030b17]/90 border border-white/10 backdrop-blur-md rounded-none min-w-0">
      <h3 ref={titleRef} className="font-primary text-xl lg:text-2xl font-bold uppercase tracking-wider text-white break-words">
        Precision Engineering
      </h3>
    </div>
  );
}
```

## Search engines (standing rule for every page)
- Export `metadata` from `pageMeta({ title, description, path })` in `src/lib/seo.ts`: unique title (under ~70 characters with the site name) and description, canonical address, share image.
- Exactly one `<h1>` per page in the HTML. A second visual copy of it is `aria-hidden` text, not another `<h1>`.
- Navigation uses real links: `Link`, or `SiteLink` when a plain click should glide or animate. Never a `<button>` that only changes page.
- Every meaningful image has `alt` text; decoration has `alt=""`.
- Add new pages to `src/app/sitemap.ts` and give them breadcrumbs with `JsonLd`; pages that list products also get `pageData()`.
- `src/app/llms.txt/route.ts` is the plain-text guide for AI assistants. It is built from the same data: never put facts there that the pages don't show.
- Structured data only states facts shown on the page. No invented phone, address, price, rating or specification.
- Demo products (`demo` in `divisionContent.ts`) show on the site but are `noindex` and not in the sitemap. Remove the flag when the real product and photo arrive.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain when the site goes live.
