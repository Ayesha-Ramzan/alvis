<p align="center">
  <img src="public/images/alvis-lockup-dark.png" width="220" alt="Alvis Marketing Agency" />
</p>

<h1 align="center">Alvis: Marketing Agency Website</h1>

<p align="center">
  A full-stack website for a digital marketing agency, with cinematic motion, a voice assistant and a working contact pipeline.
</p>

<p align="center">
  <a href="https://alvismarketing.com">alvismarketing.com</a>
</p>

![Home](docs/preview/home.png)

## Preview

| Services | About |
|---|---|
| ![Services](docs/preview/services.png) | ![About](docs/preview/about.png) |
| **Case Studies** | **Contact** |
| ![Case studies](docs/preview/case-studies.png) | ![Contact](docs/preview/contact.png) |

## Features

- **Cinematic home page**: a full-bleed photo hero slider, service ticker, manifesto, process timeline, portfolio, testimonials and animated stats.
- **Smooth motion**: Lenis smooth scrolling driven by the GSAP ticker, scroll-scrubbed effects with ScrollTrigger, and mask-based text reveals. Everything respects `prefers-reduced-motion`.
- **Voice assistant**: a "Talk to expert" web-call widget built on Retell AI, with signed webhooks and lead capture.
- **Contact and newsletter**: forms validated with Zod and React Hook Form, sent through Nodemailer.
- **Content pages**: Services, About, Case Studies (with filters), Blog, Contact, Privacy and Terms.
- **SEO ready**: metadata per page, `sitemap.ts`, `robots.ts` and a single source of truth for site identity in `lib/site.ts`.
- **Design system**: the "Porcelain & Claret" theme. Colour tokens live once in `styles/globals.css` and are exposed through Tailwind, and the fonts are self-hosted.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 14 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS 3, CSS custom properties |
| Motion | GSAP, Lenis, Framer Motion |
| Forms | React Hook Form, Zod |
| Email | Nodemailer |
| Voice | Retell AI (`retell-client-js-sdk`, `retell-sdk`) |
| UI | Radix UI primitives, Lucide icons |

## Getting started

```bash
git clone https://github.com/Ayesha-Ramzan/alvis.git
cd alvis
npm install
npm run dev
```

Open <http://localhost:3000>.

### Environment variables

Create `.env.local` in the project root. The site runs without these, but email and the voice assistant need them.

```bash
NEXT_PUBLIC_SITE_URL=https://alvismarketing.com

# contact form + newsletter
SMTP_HOST=
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=
SMTP_PASS=
CONTACT_EMAIL=

# voice assistant
RETELL_API_KEY=
RETELL_AGENT_ID=
RETELL_AGENT_VERSION=   # optional: pin a known-good agent version
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run serve` | Production server (`server.js`) used for hosting |
| `npm start` | Default Next.js production server |
| `npm run lint` | Lint the project |

## Project structure

```
app/                 routes (App Router), API routes in app/api/
  api/contact/       contact form + newsletter (Nodemailer)
  api/retell/        voice assistant: web-call token, lead capture, webhook
components/
  sections/          page sections (home, about, services, case-studies, blog, contact)
  layout/            header, footer, mobile menu
  ui/                buttons, badges, cursor, preloader, voice widget
  animations/        smooth scroll, split reveal, parallax, marquee, counters
data/                services, case studies, blog posts, testimonials
lib/                 site identity, fonts, mail, Retell helpers
styles/globals.css   design tokens and global styles
public/              images and self-hosted fonts
server.js            custom Node server for production hosting
```

## Deployment

The site is hosted on cPanel with Node.js, using the custom `server.js` entry point (`npm run serve`) instead of Vercel. Build locally with `npm run build`, upload the build output with `public/`, `server.js` and the package files, install production dependencies, and restart the Node app. Add `.env.local` on the server by hand, because it is never part of the upload.
