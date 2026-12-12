# Personal IT Portfolio (Phase 1: framework)

Next.js (App Router) + TypeScript + Tailwind CSS + Motion for React + Lucide.
No backend or database: all content lives in `src/data/`.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint
npm run build && npm start
```

## Where things live

| Path | Purpose |
| --- | --- |
| `src/app/` | Layout, metadata, global styles and design tokens (`globals.css`), fonts, robots, sitemap |
| `src/components/layout/` | `Navbar` (client), `Footer` |
| `src/components/sections/` | One file per portfolio section |
| `src/components/ui/` | Reusable cards, buttons, tags, images, icons |
| `src/components/animations/` | Motion config, shared variants, `Reveal`, `Stagger` |
| `src/data/` | All portfolio content, typed by `src/types/portfolio.ts` |
| `src/lib/` | Small utilities and hooks |
| `public/images`, `public/documents` | Future photos, resume, certificates |

## Replacing placeholder content (Phase 2)

1. Edit the files in `src/data/`. Remove `isPlaceholder: true` from each record you replace; the "Sample" badge disappears.
2. Profile photo: add `image: { src: "/images/profile.jpg", alt: "..." }` to `profile.ts`.
3. Resume: add `resume: { href: "/documents/resume.pdf", label: "Download resume" }` to `profile.ts`; the disabled button becomes a download link.
4. Projects, certifications, achievements: add entries to the arrays. Layouts adapt automatically.
5. In `src/data/site.ts`, set the real title and description, set `indexable: true`, and set `NEXT_PUBLIC_SITE_URL` in Vercel.

## Certificate gallery

Certificates live in `src/data/certifications.ts`. To show one in the gallery, save the image in `public/images/certificates/` and add it to the entry:

```ts
image: { src: "/images/certificates/oracle-java.jpg", alt: "Oracle Java Fundamentals certificate" },
```

Entries with an image open in a full-size viewer (arrow keys to browse, Esc to close). Optional per entry: `credentialId`, `credentialUrl`, and `document` (a PDF in `public/documents/`).

## Achievement photos

The slideshow in Achievements reads `src/data/achievement-photos.ts`. Save each photo in `public/images/achievements/` and add `image: { src: "/images/achievements/codefest.jpg", alt: "..." }` to its entry. Add, remove, or reorder entries freely. Landscape photos fill the frame best.

## Social links

Accounts are listed in `src/data/profile.ts` (`socials`). Each one needs a `platform` (`linkedin`, `github`, `instagram`, `facebook`, or `website`), a `label`, an `href`, and an optional short `handle`. They appear in the hero, the Contact section, and the footer.

## Ambient motion

Four slow, always-on touches, all CSS and all switched off for reduced-motion visitors: drifting hero glow, a pulsing availability dot, a skills ribbon (pauses on hover), and a bobbing scroll cue. Timing is in `src/app/globals.css` (`--animate-*`).

## Scroll animations

Shared pieces live in `src/components/animations/`: `Reveal` and `Stagger` (scroll-in), `ScrollEffect` (parallax, scale, fade tied to scroll), `ScrollText` (words light up as you scroll), `Counter` (count-up numbers), `TimelineLine` (rail that fills as you scroll), `MaskedHeading` (hero headline), and `ScrollProgress` (top progress bar). All of them switch off for visitors who prefer reduced motion. The stats under the hero are defined in `src/data/highlights.ts`.

## Design tokens

Colors, shadows and fonts are defined once in `src/app/globals.css` (`@theme`) and used as Tailwind classes: `bg-background`, `bg-surface`, `bg-card`, `bg-primary`, `text-accent`, `text-ink`, `text-muted`, `border-line`, and so on. The theme is dark purple. `primary` (#8B4AE3) is for fills and glows; use `accent` (#C2A4F4) for purple text. `subtle` (#8B7CC7) is for large or decorative text only.

## Fonts

Instrument Sans (SIL Open Font License, license file included), self-hosted in `src/app/fonts/`. It is a free neo-grotesque close to Helvetica Neue, which is a licensed font. No network request is needed at build time.

## Deploy

Push to GitHub, import the repo in Vercel, and keep the default Next.js settings.

## Look and feel (futuristic layer)

- **Fonts** (self-hosted in `src/app/fonts/`, SIL OFL, no network needed): Sora for headings, Manrope for body text, JetBrains Mono for small technical labels. Change them in `src/app/fonts.ts`; the CSS variables are wired in `src/app/globals.css`.
- **Always-on motion** (all CSS transforms, all off for reduced-motion visitors): drifting background glows (`AmbientBackground`), gliding hero grid, floating particles, rotating ring and scan line on the profile photo, blinking cursor, two opposite-direction skill ribbons, light sweeps over the stat cards and along each section's top line. Timings live in `globals.css` under `--animate-*`.
- **Interaction details**: cards glow where the cursor is (`PointerGlow` + `.glow-card`) and show HUD corner brackets that tighten on hover (`.hud`).
- To calm things down, remove an element's `animate-*` class, or delete `<AmbientBackground />` from `src/app/layout.tsx`.

## Interactive extras

- **Terminal in About** (`src/components/ui/Terminal.tsx`): visitors type or tap commands (`whoami`, `skills`, `projects`, `achievements`, `contact`, `resume`, `help`, plus a few easter eggs). Its answers are built from your data files in `src/lib/terminal-scripts.ts`, so they update automatically.
- **Quick jump** (`Ctrl K` / `Cmd K`, or the button in the navbar): search sections, projects, experience, certificates and links. Items come from `src/lib/palette-items.ts`.
- **Section rail**: dot navigation on the right edge of wide screens.
- **Hero**: the photo tilts toward the mouse, a soft spotlight follows the cursor, and the greeting types phrases from `src/components/animations/TypingGreeting.tsx`.

## Showcase-inspired touches

- **Stacked project cards** (`StackedList.tsx`, `ProjectStackCard.tsx`): cards stick below the navbar and the next one slides over them. Each card shows its number, year, summary, recognition, and up to three screenshots from the project's `gallery` (or its `thumbnail`).
- **Numbered skills list** (`SkillRow.tsx`): big gradient numerals, category, and skills, separated by hairlines.
- **Footer sheet** (`Footer.tsx`): a rounded panel with your name set large, plus Social and Contact columns.

## Type and layout upgrade

- **Fonts** (self-hosted in `src/app/fonts/`, SIL OFL): Bricolage Grotesque for headings, Instrument Serif Italic for accent words, Geist for body text, Geist Mono for labels. Wrap a word in `*asterisks*` in a section title to set it in the serif accent, e.g. `title="Featured *projects*"`.
- **Snapshot** (`src/components/sections/Snapshot.tsx`): a bento grid of facts. Numbers come from your data files; the GitHub tile reads public numbers from the GitHub API (cached for an hour, hidden gracefully if unavailable). Add a `GITHUB_TOKEN` environment variable in Vercel if GitHub ever rate-limits it.
- **Kinetic ribbon**: the big drifting words under the hero come from `ribbonWords` in `src/data/profile.ts`.
- **Certificate viewer** (`CertificateViewer.tsx`): one compact viewer with tabs, a preview, and a scrollable list instead of a long page.
- **Digital certificate copies**: `public/images/certificates/events/*.jpg` were cleaned (even lighting, true white paper, sharper text, 2x resolution) and the HackForGov 5 logo was rotated upright.

## Badges and footer

- **Badges** (`src/data/badges.ts`, `Badges.tsx`, `BadgeCard.tsx`): save a badge image in `public/images/badges/` and add an entry. Optional `verifyUrl` adds a "Verify badge" link. The terminal's `badges` command lists them too.
- **Footer**: a simple, integrated footer (initials, short line, Explore links, social icons). The big outlined name, the Snapshot grid, and the kinetic ribbon were removed in favour of the earlier stats band.
