# CLAUDE.md

## Project overview
Alvis agency website. Next.js 14 App Router, TypeScript, Tailwind CSS v3.
Deployed to Namecheap cPanel via a custom Node.js server (`server.js`), not Vercel.

## Commands
```
npm run dev      # next dev
npm run build    # next build
npm run lint     # next lint
npm run serve    # NODE_ENV=production node server.js  ← cPanel deploy, not npm start
```

## Deployment to Namecheap cPanel

**One-line deploy:** `python3 deploy.py`

The `deploy.py` script automates the entire production workflow:

1. **Local build** — Runs `npm run build` and verifies the `.next` output directory exists.
2. **Package artifacts** — Zips `.next`, `public`, `server.js`, `package.json`, `package-lock.json`, `next.config.mjs` (~12 MB). Excludes `.next/cache`, `node_modules`, `.git`, source files.
3. **SSH/SFTP upload** — Connects to Namecheap cPanel via paramiko using credentials from `AGENTS/cpanel-ssh.md` (gitignored). Uploads the zip.
4. **Extract and install** — Extracts on the server at `~/alvis`, runs `npm install --omit=dev` for production dependencies only.
5. **Restart app** — Signals Node.js via `cloudlinux-selector restart` (cPanel's process manager).
6. **Health check** — Waits 6 seconds and verifies `https://alvismarketing.com/` responds 200 OK.

**SSH details** (stored in `AGENTS/cpanel-ssh.md`):
- Host: `198.187.29.21:21098`
- User: `alvigohn`
- App root: `~/alvis`
- Node binary: `/opt/alt/alt-nodejs20/root/usr/bin/node`

**Do not commit `AGENTS/cpanel-ssh.md`** — it holds plaintext credentials and is in `.gitignore`.

## Architecture
- **Routing:** `app/` directory. Each route is a `page.tsx`. Root layout: `app/layout.tsx`.
- **Home sections:** `components/sections/home/` — one file per section, all `'use client'`.
- **Other page sections:** `components/sections/{about,blog,contact,case-studies,services}/`.
- **UI primitives:** `components/ui/` — Button, Badge, Container, SectionLabel, CustomCursor, Preloader.
- **Layout:** `components/layout/` — Header, Footer, MobileMenu. Footer is in root layout, not pages.
- **Static data:** `data/` — blogPosts.ts, caseStudies.ts, services.ts, testimonials.ts.
- **Site identity:** `lib/site.ts` is the single source of truth for the canonical URL,
  contact email, phone, NAP, Google Maps link, social URLs **and company stats**.
  Never hardcode any of these in a component. `siteUrl` strips a trailing slash from
  `NEXT_PUBLIC_SITE_URL`; use `absoluteUrl('/path')` to build absolute links.
- **Design tokens:** CSS vars in `styles/globals.css` `:root`, exposed through
  `tailwind.config.ts`. **This is the only place the theme lives** — repointing those vars
  reskins every page at once. See Design system.
- **Homepage section order** (`app/page.tsx`): HeroCinematic → ServicesTicker →
  ServicesShowcase → Manifesto → ProcessTimeline → PortfolioPreview → Testimonials →
  StatsCounter → HomeCTA. `StatsCounter` is the "Why Businesses Choose Alvis" band.
  Each section carries an `id` (`#services`, `#why`, `#process`, `#work`, `#clients`,
  `#numbers`, `#start`) for anchor links.
- **Motion stack:** Lenis smooth scroll + GSAP + framer-motion. Shared primitives live in
  `components/animations/` — `SmoothScroll`, `SplitReveal`, `useMagnetic`, `useParallax`,
  `Marquee`, `useScrollReveal`, `useCounterAnimation`. See the Motion section below.
- **Fonts:** **self-hosted** via `next/font/local` in `lib/fonts.ts`, reading woff2 from
  `public/fonts/`, injected as `--font-display/body/mono` vars. Not `next/font/google` —
  that fetched at build time and failed the build when Google was unreachable.
- **Contact API:** `app/api/contact/route.ts` (nodemailer). No other API routes.
  Handles two payloads: the Zod-validated contact form, and `{ type: 'newsletter' }`
  signups. Both send real mail via `lib/mail.ts` — newsletter signups used to be
  `console.log`-ed and silently dropped.
- **Newsletter forms** (footer, blog sidebar, blog CTA) all share
  `components/hooks/useNewsletterSubscribe.ts`. Markup differs per placement, behaviour
  does not. Two of the three previously had no submit handler at all.
- **Voice assistant:** Retell AI web-call widget, `components/ui/VoiceAgent.tsx`, mounted
  globally in `app/layout.tsx`. Three routes under `app/api/retell/`:
  `web-call` (mints a 30-second access token — never prefetch it, it expires),
  `lead` (the agent's `capture_lead` function), `webhook` (`call_analyzed`).
  Both inbound routes verify `X-Retell-Signature` via `lib/retell.ts`, which delegates
  to `retell-sdk`'s `verify()` — see the signature gotcha below before touching it.
  Always pass the **raw** body; re-serialising parsed JSON changes the bytes.
  Leads are appended to `.leads/voice-leads.jsonl` **before** email is attempted, so a
  failing SMTP account cannot lose them. `.leads/` is gitignored.
  The call flow rings first and connects after (`RING_MIN_MS` in `VoiceAgent.tsx`,
  currently 4000ms): Retell speaks its greeting the instant it joins, so connecting
  during the ring would talk over the ringtone or clip the opening line.
  The ringback is synthesized in `lib/ringtone.ts` (Web Audio, no audio file).
  Agent config reference lives in `AGENTS/retell-voice-agent.md` (gitignored).
  Needs `RETELL_API_KEY` and `RETELL_AGENT_ID` in `.env.local` **and on the server** —
  `deploy.py` never uploads `.env.local`. Optional `RETELL_AGENT_VERSION` pins the
  agent version (see versioning gotcha).
- **No global state.** All state is local React or URL params.

## Design system

> **"Porcelain & Claret".** White ground, navy structure and type, one claret-maroon
> accent. Navy and maroon both come from the Alvis logo mark; the ground is paper. The
> whole site runs this; there is no other theme in source. The homepage is the reference
> implementation.
>
> This replaced the previous dark **"Obsidian & Ember"** scheme (near-black ground,
> `#E11D35` crimson). Nothing in source should still be on those values.

The full rationale, milestones and asset notes live in **`UI-REV-PLAN.md`** at the repo root.

### Palette
| Role | Token | Hex |
|---|---|---|
| Ground (paper) | `bg` | `#FFFFFF` |
| Ground (raised) | `bg-raised` | `#F4F6FA` |
| Surface / card | `surface` | `#FFFFFF` |
| Surface hover | `surface-2` | `#EDF1F8` |
| Hairline | `border` | `#E3E8F0` |
| Hairline (strong) | `border-dark` | `#C7D1E0` |
| **Claret (primary)** | `accent` | `#8C1C2B` |
| Claret deep | `accent-dark` | `#6B1220` |
| Claret bright | `accent-bright` | `#A8253A` |
| Navy band | `bone` | `#0F1E3D` |
| Navy band surface | `bone-surface` | `#16264A` |
| Navy band hairline | `bone-border` | `#2C3E68` |
| Text on navy band | `ink` | `#F5F8FD` |
| Text on paper | `text` | `#0F1E3D` |
| Text muted | `text-muted` | `#4A5878` |
| Text faint | `text-faint` | `#8494B0` |

**`bone` names a role, not a colour** — it is *the contrasting band*. Under the dark theme
the ground was navy and the bands were bone-white; now the ground is white and the bands
are navy. Every `bg-bone` / `text-ink` consumer kept working through the flip untouched,
because the two values simply traded places. Do not rename it to "navy" on the assumption
it is a colour; the next reskin may trade them back.

**Two claret values exist off-table, and both are deliberate:**
- `#C0384C` — claret **over photography**. Base claret is 2.2:1 against a hero scrim and
  reads as a smudge. Heroes use this for type; solid claret fills keep the base value,
  since white type carries those on its own.
- `#E88A99` — claret **on the navy bands**, for the same reason in the other direction.

Never use `accent-dark` as a text colour on a navy band. It is four points off the ground
and effectively invisible; this shipped once and had to be corrected.

### Retheming: what a hex pass cannot see
A find-and-replace over hex values misses three things, and all three shipped as invisible
text during the Porcelain & Claret migration. Check them by hand on any future reskin:

1. **Tailwind colour *classes*** — `text-white`, `text-white/60`, `bg-surface`, `bg-subtle`.
   A section written as a dark slab keeps its white type while its ground turns to paper.
   Eight surfaces broke this way. Note `bg-surface` is the nastier case: the class itself
   repoints correctly, so a pill silently becomes white while its inline label stays bone.
2. **`rgba()` values** — glows, scrims and tints carrying the old chroma as raw channels.
3. **Image assets** — `alvis-lockup-light.png` is a *bone* wordmark. It is correct over the
   hero photo and invisible on white; the header swaps it on scroll and the footer uses the
   dark one.

The check that actually finds these is a browser sweep: walk every text node, resolve its
painted ancestor, compute the contrast ratio. Two false-positive classes are expected and
should be confirmed by eye rather than "fixed" — alpha fills like `bg-accent-soft` are not
composited against what is behind them, and a scrim on an absolutely-positioned *sibling*
is not an ancestor, which is why `CaseStudyHero` reads as white-on-white and is fine.

Tokens are defined once in `styles/globals.css` `:root` and exposed through
`tailwind.config.ts`. **Retheme there, not in components.** Prefer `bg-surface` /
`text-muted` / `border-border` over hex; inline hex is acceptable where a section's values
are fixed by the design, but must come from this table.

The Material-style aliases (`primary`, `on-surface`, `surface-container-*`,
`outline-variant`, …) still resolve — they now point at the tokens above rather than at
their own hex.

### Section rhythm
`photo hero → claret ticker → paper → navy → paper → paper → navy → paper → paper`

The navy bands are load-bearing: an unbroken white slab is as monotonous to scroll as an
unbroken dark one. Navy carries the manifesto, the testimonials and the selected work —
the sections meant to be read or dwelt on rather than scanned.

**The heroes stay dark.** A photographic hero under a dark scrim is correct in a light
theme — it is what gives the page its opening contrast. Do not "fix" them to white.

### Texture
- **Film grain** — `components/ui/GrainOverlay.tsx`, mounted once in `app/layout.tsx`.
  A fixed `feTurbulence` data-URI at 2.5% `mix-blend-multiply`. Under the dark theme this
  was 5% `overlay`; on paper those values read as a dirty screen rather than film grain.
- **Claret light-leaks** — `.ember-leak-l` / `.ember-leak-r` in `globals.css`. Now a
  16%-opacity tint, not the accent at full strength: a hard wedge that read as a light
  leak against near-black reads as a printing error against paper. Needs a
  `position: relative; overflow: hidden` parent.
- **Claret bloom** — `.ember-bloom`, a soft radial glow for CTA panels and big numerals.

### Palette guard
A grep for the legacy blue `#004ac6|#0b1c30|#434655|#c3c6d7|#eff4ff|#e5eeff|#2563eb|#1d4ed8`,
the old light-red `#fff8f7|#fdeeed|#f8e0df|#e63946|#271717|#5b403f|#8f6f6e|#e4bebc|#0a1b3d`,
**or** the Obsidian & Ember set `#070B18|#0C1223|#121A2E|#1E2942|#E11D35|#B7102A|#FF3B4E|#F4F1EC|#9AA5BD`
over `app components lib styles data` must return nothing **outside the media allow-list**.

The allow-list is the photographic sections, which keep dark scrims by design:
`HeroCinematic`, `PortfolioPreview`, the five page heroes, `CaseStudyHero`, `ContactMap`,
`Preloader`, `VoiceAgent`. Those legitimately still contain dark `rgba()` scrims — but
their *chroma* was moved to claret along with everything else.

### Fonts
- `font-display` → Plus Jakarta Sans (headlines)
- `font-body` → Inter (body)
- `font-mono` → DM Mono

All three are self-hosted from `public/fonts/` (latin subset; Jakarta and Inter are
variable fonts, so one file covers each weight range). To refresh, re-download the latin
`@font-face` woff2 from the Google Fonts CSS API under the same filenames.

### Type scale (from `tailwind.config.ts`)
`display-3xl` → `display-2xl` → `display-xl` → `display-lg` → `display-md` → `body-lg` →
`body-md` → `body-sm` → `label`. `display-3xl` is the hero headline, deliberately capped at
`clamp(2.35rem, 5vw, 4.5rem)` so the whole hero composition still fits `100svh` on a
900px-tall laptop — any bigger and the client logos fall below the fold.

### Motion
- One ease everywhere: `cubic-bezier(0.16, 1, 0.3, 1)`. Durations: micro 200ms, reveal
  700ms, hero 1100ms.
- **Lenis is driven by the GSAP ticker**, not its own rAF (`autoRaf: false`), and
  `lenis.on('scroll', ScrollTrigger.update)` keeps scrubbed tweens in sync. Two independent
  loops desync by a frame and scrubbed elements shimmer. It never mounts under
  `prefers-reduced-motion`.
- **ScrollTrigger is for scrubbed effects only** — parallax, the process rail, the
  manifesto text — where the element is visible throughout and the tween only modulates it.
  Entrances use IntersectionObserver (`useScrollReveal`), because a card that is invisible
  until an async-loaded plugin fires is a card that can stay invisible forever.
- Reveals are mask-based (`.mask-line`, slide up from inside a clipped box), never a bare
  opacity fade.

### Never do
- No `framer-motion` `whileInView` + `initial={{ opacity: 0 }}` on section cards — cards in
  viewport on mount start invisible and never animate. Already burned by this once.
  Use plain `div` + Tailwind CSS hover transitions instead.
- **Content renders visible by default.** Animation may only hide it *after* JS has confirmed
  it will run. Every reveal in `components/animations/` follows this; keep it that way.
- No Material Symbols icons. Stitch exports use them; always substitute. Use **inline SVG**
  (24×24 viewBox, `strokeWidth` ~1.8, round cap/join) so icon colour can be driven by the
  same constants as the rest of the section. Lucide React is fine where a component already
  imports it (e.g. `Menu` in Header).
- No external Stitch image URLs in source. Download to `public/images/` first (see gotchas).
- **One chroma.** Ember is the only colour on the page; everything else is a warm neutral.
  If a section wants a second colour, the answer is a different tone of navy. The old
  per-category hues (blue/violet/green/amber) were deliberately collapsed into ember.
- Do not partially convert a page. Rebuild it in one pass, otherwise it ends up with two
  palettes on screen at once.

## Conventions
- All `components/sections/home/` files are `'use client'` — they use hover state or refs.
- New home sections go in `components/sections/home/NewSection.tsx`, exported as named function.
- Import and add to `app/page.tsx` directly — no barrel files.
- Stitch-sourced images: download with `curl` to `public/images/<subfolder>/`, use `<img>` tag
  (not `next/image`). The `next.config.mjs` CSP allows `img-src https:` but don't rely on
  external CDN URLs — they expire. Homepage assets live in `public/images/homepage/`.
  The `<img>` usage trips the `@next/next/no-img-element` lint warning — that is expected and
  accepted, not something to "fix".
- CSS-only utilities needed by Stitch sections (masonry grid, tilt cards, speech bubble, etc.)
  live in `styles/globals.css` after the existing `@tailwind utilities` block. Homepage
  animations `hero-float` and `logo-scroll` are keyframes there, applied via inline
  `style={{ animation: ... }}`.

### Pulling a screen out of Stitch
Use the **Stitch MCP tools only** — do not drive the Stitch web UI with browser automation.
1. `mcp__stitch__list_screens` with the project id → find the screen by `title`, take
   `htmlCode.downloadUrl`.
2. `curl -sL "<url>" -o <scratchpad>/screen.html`, then read the file. Do not use WebFetch —
   it summarises the page instead of returning raw HTML.
3. Extract asset URLs from that saved HTML with `grep` and `curl` them into
   `public/images/<subfolder>/`. Copying a URL by hand truncates the long tokens and silently
   downloads a Google error page — check with `file` that you got real image data.

#### Generating a screen (the MCP tool times out — use the HTTP endpoint)
`mcp__stitch__generate_screen_from_text` **will time out** for anything bigger than a trivial
page. Claude Code's MCP client caps tool calls at ~60s and has no configurable tool timeout,
while Stitch needs 2–10 minutes. The call dies mid-flight and the screen is never persisted.

The Stitch MCP server is a plain **stateless JSON-RPC HTTP endpoint**, so call it directly and
set your own timeout. The API key lives in `~/.claude.json` under
`projects → /home/kraveil/alvis-project → mcpServers → stitch → env → STITCH_API_KEY`
(note: the MCP server is registered on the **parent** directory, so its tools are not
exposed inside this project — the HTTP route below is the only way in from here):

```
POST https://stitch.googleapis.com/mcp
  X-Goog-Api-Key: <key>
  Content-Type: application/json
  Accept: application/json, text/event-stream
  {"jsonrpc":"2.0","id":1,"method":"tools/call",
   "params":{"name":"generate_screen_from_text","arguments":{...}}}
```
No `initialize` handshake or session id is needed. Run it in the background with a 900s timeout.

#### Stitch has no standalone image generator
Confirmed against `tools/list`: the tools are project/screen/design-system operations only.
Imagery comes out **embedded in generated screens** — prompt for a page whose content is the
pictures you want, then harvest the asset URLs from the screen HTML. The CDN accepts a size
suffix, so append `=w1920-h1080-c` to get a usable resolution instead of the 512px default.
The URL prefix varies between runs (`/aida-public/` and `/aida/` have both appeared), so
match on `lh3.googleusercontent.com/aida` rather than the longer form, and pair each URL
with its `alt` text to name files correctly.

#### One call ≠ one full page
Gemini caps output length, so a seed generation only ever returns **navbar + hero + footer**
(~2,900px tall) no matter how detailed the prompt. Build long pages iteratively:
seed → `edit_screens` → `edit_screens`, 2–3 sections per pass, always chaining from the newest
screen id (**`edit_screens` mints a new screen id every pass**).

#### Other traps
- `list_screens` and `get_project` are heavily cached and can lag by 10+ minutes — a new screen
  genuinely exists even when absent from the listing. `get_screen` reads fresh; prefer the id
  returned inline by the generate/edit call.
- Stitch ignores "no Material Symbols" on the seed pass. Tell it again in an `edit_screens`
  pass ("replace every Material Symbols icon with inline SVG") — that does clear them.
- It also drifts on exact copy (renames "Discover"→"Discovery", drops a coloured word). Treat
  Stitch output as layout/structure and re-type the exact copy from the design during the port.
- For hero art, cropping the illustration straight out of `AGENTS/pages/*.jpeg` with
  ImageMagick beats Stitch's generated image — it is the actual target art on clean white.
  Watch the crop height so you don't catch the next section's pills/cards in the bleed.

## Known gotchas
- **OUTSTANDING — outbound email is broken in production.** SMTP auth fails with
  `535 5.7.8 Authentication failed` because `SMTP_USER` is a **Gmail address** while
  `SMTP_HOST` is `mail.privateemail.com` (Namecheap). You cannot authenticate to Namecheap's
  mail server with a Gmail account. Nothing sends: contact form, newsletter signups, and
  voice-agent lead notifications all fail. Fix on the server in `~/alvis/.env.local` —
  `SMTP_USER` and `CONTACT_EMAIL` must be `info@alvismarketing.com` with that mailbox's own
  password. Until then, voice leads survive only in `.leads/voice-leads.jsonl` on the server
  and the contact form silently loses every submission.
- **cPanel deploy:** Use `python3 deploy.py` to push to production. It handles the full build → zip → upload → extract → restart cycle. The `server.js` file is the production entry point (not `npm start`).
- **`.env.local` is never uploaded by `deploy.py`** (by design — it must not clobber server
  secrets). Any new env var has to be added to `~/alvis/.env.local` by hand or the feature
  500s in production while working fine locally. Bit us with `RETELL_API_KEY`.
- **RETIRED — `ProcessCascading` and `speech-bubble::after`.** Both are gone. The
  coordinate-coupled zigzag (absolutely-positioned cards whose CSS custom properties had to
  be hand-synced with hardcoded SVG `<line>` percentages) was replaced by `ProcessTimeline`,
  whose connector is a single `scaleX`-animated rule with no shared magic numbers. Do not
  reintroduce a layout where two things must agree on a constant to line up.
- **Client logos are pre-keyed, not CSS-filtered.** `public/images/homepage/light/` holds
  bone monotone versions. The originals are a mix of black-on-white and light-on-dark
  exports, so no single filter works: `brightness(0) invert(1)` turns the white-background
  files into solid rectangles. Always use the `light/` copies on the dark ground.
- **Use the horizontal logo lockup in UI.** `public/images/alvis-lockup-light.png` (bone
  wordmark) and `-dark.png`. The supplied artwork (`alvisLogo.jpg` — despite the name it is
  an RGBA **PNG** and already has alpha) is a *vertical* stack; at navbar height its
  wordmark collapses to ~10px of mush. `alvis-mark.png` is the mark alone.
- **Inner-page illustrations use the `-cut` variants.** `hero-illustration-cut.png` has its
  light background flood-filled away from the border so it floats on navy. The flood is
  seeded from the edge, not colour-keyed globally, because a global key eats the white
  document cards *inside* each illustration.
- **`tsconfig.tsbuildinfo`** and **`next-env.d.ts`** are in `.gitignore`. If tsc complains about
  missing incremental build info, that's expected — it regenerates on first compile.
- **Logo:** `public/images/alvisLogo.jpg` is the *source* artwork — despite the extension it
  is an RGBA PNG that already carries alpha. Visible UI uses the derived
  `alvis-lockup-light.png` / `-dark.png` (horizontal) and `alvis-mark.png` (mark only).
  `public/logo.svg` still exists but is only the favicon source; do not use it in visible UI.
- **Preloader:** uses `sessionStorage` key `alvis_preloader_shown` to show only once per session.
  Clearing that key in DevTools → Application → sessionStorage replays it.
- **Dev server serves unstyled HTML after a config change.** Editing `tailwind.config.ts` or
  `globals.css` while `next dev` is running can leave a stale CSS chunk — the page renders as
  raw serif HTML with the `sr-only` "Skip to main content" link visible. Restart `npm run dev`.
  Verify it is only a cache issue by confirming `npm run build` still emits a full-size
  `.next/static/css/*.css` (~56KB); if it does, the config is fine.
- **The CSP and Permissions-Policy gate the voice widget.** `next.config.mjs` must keep
  `microphone=(self)` (not `microphone=()`, which blocks getUserMedia outright even
  same-origin) and `connect-src` must allow `wss://*.livekit.cloud` — the Retell SDK
  signals through LiveKit Cloud (`wss://retell-ai-4ihahnq7.livekit.cloud`). Tightening
  either one silently kills the assistant with no visible error but a console CSP block.
- **Never hand-roll the Retell webhook signature.** It is *not* `HMAC-SHA256(apiKey, body)`.
  The header is `v=<timestamp>,d=<hex>`, the digest covers `body + timestamp`, and there
  is a five-minute replay window. Retell does not publish the algorithm; the docs only say
  to use the SDK. A hand-written HMAC over the body alone returns 401 for every genuine
  request while still passing your own tests — which is exactly how it shipped once and
  silently 401'd 28 calls' worth of webhooks. Use `retell-sdk`'s `verify()`; it is async,
  so `await` it. To generate a valid test signature, use the SDK's `sign()`.
- **Retell serves the LATEST agent version, published or not.** `create-web-call` without
  an explicit `agent_version` ignores both the publish flag and the version selected in the
  dashboard UI. An unfinished draft is live to visitors the moment it exists. Confirmed
  against real call records. Set `RETELL_AGENT_VERSION` to pin the site to a known-good
  version while editing. Also note the dashboard's version *titles* are free text and drift
  from the real numbers (a version titled "v06" was actually V7) — trust the API, not the label.
- **Retell agent versioning:** a published agent version cannot be PATCHed
  (`422 Cannot update published agent`). Create a draft with
  `POST /create-agent-version/{id}` with `base_version`, PATCH that version, then
  `POST /publish-agent/{id}?version=N`. Note the new draft branches its Retell-LLM from
  the *base* version, so prompt edits made on a different LLM version do not carry over.
- **Retell knowledge bases are multipart, not JSON.** `create-knowledge-base` takes
  `multipart/form-data` where `knowledge_base_urls` / `knowledge_base_texts` are
  **JSON-encoded strings**, not repeated `field[]` entries. A JSON body returns a bare
  `500 Internal Server Error`. Adding a text source to an existing KB also 500s — create a
  second KB instead; an agent can have several attached.
- **RETIRED — Google Fonts build dependency.** Fonts are now self-hosted via
  `next/font/local` from `public/fonts/`, so nothing is fetched at build time. Previously
  `next/font/google` failed the entire build when fonts.googleapis.com was unreachable
  (Node's fetch can hang on the IPv6 route even where `curl` succeeds).
- **Lenis and GSAP share one clock.** `SmoothScroll` sets `autoRaf: false` and drives Lenis
  from `gsap.ticker`, plus `lenis.on('scroll', ScrollTrigger.update)`. If you ever see
  scrubbed elements shimmering against the page, that wiring has been broken.
- **The dev server is flaky about CSS after theme edits, more than the note above suggests.**
  When verifying visually, prefer the real artifact: `npm run build && PORT=3005 npm run serve`.
  Note `next dev` overwrites `.next`, so rebuild before serving production.
