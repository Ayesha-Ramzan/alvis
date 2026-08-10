# Alvis — UI/UX Revamp: "Obsidian & Ember"

The record of what this rebuild changed, why, and the rules any future section
has to follow to stay consistent with it.

---

## 1. The problem

The site read as an AI-generated template, and it was worth being specific
about why rather than calling it "generic":

- **One flat ground everywhere.** Every page and every section sat on the same
  `#fff8f7`. With no tonal rhythm the eye had nothing to travel along, so a
  long page felt like one undifferentiated scroll.
- **A hero that was a layout, not a statement.** Two columns: text on the left,
  a floating phone PNG on the right. That exact arrangement ships in every
  free template.
- **Motion with no intent.** The entire interaction budget of the services
  section was `translateY(-4px)` on hover. Nothing was scroll-linked, nothing
  had weight, nothing rewarded attention.
- **The palette did not match the brand.** The logo is a **navy and crimson**
  chevron. The site was flat light red. Nothing on screen agreed with the mark
  in the top-left corner.

## 2. The direction

Five references were supplied in `AGENTS/Designs/`. Four of the five are dark,
and the strongest — Velocity Digital — is a dark, crimson-accented agency site
with a cinematic full-bleed hero, huge uppercase display type and red
light-leaks bleeding in at the section seams. Nexform contributed the
service-rows-with-image-reveal pattern, Boostly the scroll-scrubbed statement,
Migital the overlapping light panels, Jenny the dark services block.

So the theme moved to a **midnight-navy ground with a single crimson accent** —
which is not a departure from the brand but a return to it. Both colours come
straight out of the logo.

---

## 3. The design system

### Palette

| Role | Token | Hex |
|---|---|---|
| Ground (deep) | `bg` | `#070B18` |
| Ground (raised) | `bg-raised` | `#0C1223` |
| Surface / card | `surface` | `#121A2E` |
| Surface hover | `surface-2` | `#182138` |
| Hairline | `border` | `#1E2942` |
| Hairline (strong) | `border-dark` | `#2A3654` |
| **Ember (primary)** | `accent` | `#E11D35` |
| Ember deep | `accent-dark` | `#B7102A` |
| Ember bright | `accent-bright` | `#FF3B4E` |
| Bone (light bands) | `bone` | `#F4F1EC` |
| Bone surface | `bone-surface` | `#FFFFFF` |
| Bone hairline | `bone-border` | `#DED7CC` |
| Ink (text on bone) | `ink` | `#0A1024` |
| Text on dark | `text` | `#F4F1EC` |
| Text muted | `text-muted` | `#9AA5BD` |
| Text faint | `text-faint` | `#5D6884` |

**One chroma only.** Ember is the sole colour on the page; everything else is a
warm neutral. That restraint is the single biggest difference between a luxury
dark theme and a generic one. The old per-category hues (blue for development,
violet for ORM, green for digital marketing) were collapsed into ember for
exactly this reason.

All of it lives in `styles/globals.css` `:root` and is exposed through
`tailwind.config.ts`. **Retheming happens there and nowhere else** — repointing
those variables is what moved every page at once.

### Rhythm

`dark → ember → dark → bone → dark → dark → bone → dark → dark`

The bone bands are load-bearing. An unbroken dark slab is exhausting to scroll
and reads cheap however good the palette is. Bone carries the manifesto and the
testimonials — the two moments meant to be *read* rather than scanned.

### The two textures that sell it

1. **Film grain** (`components/ui/GrainOverlay.tsx`) — a fixed, non-interactive
   `feTurbulence` data-URI layer at 5% with `mix-blend-mode: overlay`. A flat
   dark ground reads as unpainted CSS; a few percent of noise makes it read as
   a graded image. It is the cheapest premium signal available.
2. **Ember light-leaks** (`.ember-leak-l` / `.ember-leak-r`) — crimson wedges
   bleeding in at section seams, straight from the Velocity reference. Pure
   CSS, no assets.

### Motion language

- One ease everywhere: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out). One ease is
  one voice.
- Durations: micro `200ms`, reveal `700ms`, hero `1100ms`.
- Reveals are **mask-based** — content slides up from inside a clipped box.
  A masked reveal reads as craft; a bare opacity fade reads as the framework
  default.
- Everything respects `prefers-reduced-motion`.

### Type

`font-display` Plus Jakarta Sans · `font-body` Inter · `font-mono` DM Mono, all
**self-hosted** from `public/fonts/` (see §6).

Display scale tops out at `display-3xl` — `clamp(2.35rem, 5vw, 4.5rem)`, sized
so the whole hero composition still fits inside `100svh` on a 900px-tall
laptop. Any larger and the social proof falls below the fold.

---

## 4. What was built

### Foundation — `components/animations/`

| File | Purpose |
|---|---|
| `SmoothScroll.tsx` | Lenis, driven by the **GSAP ticker** (`autoRaf: false`) with `lenis.on('scroll', ScrollTrigger.update)`. Two independent rAF loops desync by a frame and make scrubbed elements shimmer. Never mounts under reduced motion. |
| `SplitReveal.tsx` | Line-by-line masked headline reveal. Renders **visible**, hides only once JS confirms it can animate. |
| `useMagnetic.ts` | Cursor attraction via `gsap.quickTo`. Listens on `window`, not the element, so the pull starts before the cursor arrives. Desktop + fine-pointer only. |
| `useParallax.ts` | ScrollTrigger-scrubbed translation for background plates. |
| `Marquee.tsx` | Seamless CSS ticker; duplicate track is `aria-hidden`. |
| `useScrollReveal.ts` | *(existing, unchanged)* IntersectionObserver card entrances. |
| `useCounterAnimation.ts` | Rewritten onto IntersectionObserver with a snap-to-target fallback. |

### Homepage — `components/sections/home/`

| Section | The move |
|---|---|
| `HeroCinematic` | Full-bleed `100svh` slider, 5 plates, 6s dwell, crossfade + Ken Burns. Two-axis scrim guarantees type contrast on every plate. Masked headline reveal, magnetic CTAs, slide rail, client marquee in the first viewport. |
| `ServicesTicker` | Full-bleed ember marquee. Seams the hero into the page and is the first unmistakably designed element. |
| `ServicesShowcase` | **The biggest single upgrade.** Nine full-width rows, not a grid. Hover sweeps an ember fill, slides the title, and floats a cursor-tracked image preview. |
| `Manifesto` | Bone band. Words resolve faint → ink on scroll. No cards, nothing to click. |
| `ProcessTimeline` | Replaces the coordinate-coupled zigzag (see §5). Connector draws itself via `scaleX`. |
| `PortfolioPreview` | Asymmetric 7/5 grid. Covers sit back as texture at rest and resolve on hover. |
| `Testimonials` | Bone band, one anchored quote at a time. Monogram attribution. |
| `StatsCounter` | Oversized ember numerals on hairlines, ember bloom behind. |
| `HomeCTA` | Full-bleed, ember bloom, one magnetic CTA. |

### Chrome

- `Header` — invisible over the hero, condenses into a blurred obsidian pill past 50px.
- `Preloader` — counter to 100, then a **curtain wipe** off the top. Skipped entirely under reduced motion.
- `CustomCursor` — dot + trailing ring, `mix-blend-mode: difference`, states via **event delegation** so late-rendered elements are covered.
- `Footer`, `MobileMenu`, `VoiceAgent` launcher — all on the dark palette.

### Assets

All generated or derived, nothing hot-linked:

- `public/images/hero/` — five cinematic 1920×1080 plates + 1280px mobile variants, generated through the Stitch HTTP endpoint.
- `public/images/services/` — six service plates, same route.
- `public/images/alvis-lockup-light.png` — **horizontal** logo lockup. The supplied artwork is a vertical stack; in a 48px navbar that squashes the wordmark to ~10px of mush. The mark and wordmark were split and recomposed side by side, and the near-black wordmark remapped to bone.
- `public/images/homepage/light/` — client marks keyed to bone monotone. The originals are a mix of black-on-white and light-on-dark exports, so no single CSS filter could normalise them: `brightness(0) invert(1)` turned the white-background files into solid rectangles. They are keyed off-line by luminance, with the polarity chosen from the sampled corner.
- `public/images/*/hero-illustration-cut.png` — inner-page illustrations with their light backgrounds flood-filled away from the border, so they float on navy.

---

## 5. Gotchas retired

- **`ProcessCascading`'s coordinate coupling.** Four absolutely-positioned cards driven by CSS custom properties, with dashed SVG arrows at hardcoded percentage x-values that had to be hand-synced — rewording a step so it wrapped differently silently misaligned the arrows. `ProcessTimeline` has no shared magic numbers.
- **`speech-bubble::after`'s hardcoded white triangle.** Deleted with the old testimonials markup.
- **`html.anim-fallback`.** Dead CSS that force-cleared `transform` on every element; it would have broken Ken Burns and the marquees.
- **`next/font/google` build dependency.** See §6.

## 6. Fonts are now self-hosted

`lib/fonts.ts` moved from `next/font/google` to `next/font/local`, reading
woff2 files from `public/fonts/` (latin subset only; Plus Jakarta Sans and
Inter are variable, so one file covers each weight range).

Two reasons, in order:

1. **Performance.** A self-hosted woff2 arrives on a connection the browser has
   already opened, instead of after a DNS lookup and TLS handshake to
   `fonts.gstatic.com`. On a cinematic hero where the headline *is* the page,
   that is the difference between type painting immediately and a visible
   fallback flash.
2. **Builds no longer depend on Google being reachable.** `next/font/google`
   fetches at build time and failed the entire build when it could not.

To refresh: re-download the latin `@font-face` woff2 from the Google Fonts CSS
API into `public/fonts/` under the same filenames.

---

## 7. Rules for new work

1. **Never** `framer-motion` `whileInView` + `initial={{ opacity: 0 }}` on
   section cards. Cards already in the viewport at mount start invisible and
   never animate.
2. Content renders **visible by default**; animation may only hide it *after*
   JS has confirmed it will run. Every reveal here follows this.
3. ScrollTrigger is for **scrubbed** effects only — where the element is
   visible throughout and the tween merely modulates it. Entrances use
   IntersectionObserver.
4. Inline SVG only. No Material Symbols, no icon fonts. 24×24 viewBox,
   `strokeWidth` 1.8, round caps.
5. One chroma. If a new section wants a second colour, the answer is a
   different tone of navy.
6. Reach for the tokens (`bg-surface`, `text-muted`, `border-border`) before
   writing hex. Inline hex is acceptable where a section's values are fixed by
   the design, but it must come from the table in §3.
7. Never convert a page halfway — that is how two palettes end up on screen at
   once.
8. Restart `npm run dev` after touching `tailwind.config.ts` or `globals.css`.
   The dev server serves a stale CSS chunk and the page renders as raw serif
   HTML with the skip-link visible.

## 8. Verification performed

- `npm run build` clean; CSS chunk 44.9 KB (a few KB would mean the token
  rewrite broke Tailwind's content scan).
- `npm run lint` — only the pre-existing, accepted `@next/next/no-img-element`
  warnings.
- Every route walked at 1440×900 against the **production** build: `/`,
  `/about`, `/services`, `/case-studies`, `/contact`, `/blog`, a blog post, a
  case study, `/privacy`, `/terms`. No page shows two palettes.
- Motion **on**: preloader hands off to the hero, slider advances and
  crossfades, counters resolve, masked reveals fire, marquees loop.
- Motion **reduced**: Lenis never mounts, the preloader is skipped, the slider
  parks on plate one, all content is present and static.
- 390×844 mobile: services rows stack, hero fits, no horizontal scroll.
- Palette guard: no legacy blue and no old light-red hex anywhere in
  `app components lib styles data`.

## 9. Not addressed

**Outbound email is still broken in production** and is unrelated to this work.
`SMTP_USER` is a Gmail address while `SMTP_HOST` is Namecheap's
`mail.privateemail.com`, so authentication fails with `535 5.7.8`. Contact-form
submissions, newsletter signups and voice-agent lead notifications all fail to
send. Fix on the server in `~/alvis/.env.local`. Voice leads survive in
`.leads/voice-leads.jsonl`; contact-form submissions do not survive at all.
