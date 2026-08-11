'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { Marquee } from '@/components/animations/Marquee'

/**
 * The cinematic hero.
 *
 * The old hero was a text column beside a floating phone PNG — the single
 * clearest "template" tell on the site. This replaces it with a full-bleed
 * image slider: five graded plates of the work Alvis actually does, each held
 * for 6 seconds with a slow Ken Burns push so the frame is never static, and a
 * crossfade between them rather than a slide (a slide draws the eye to the
 * motion; a dissolve keeps it on the headline).
 *
 * Everything readable sits on a two-axis scrim — a vertical navy gradient plus
 * a left-weighted horizontal one — so the type has a guaranteed contrast floor
 * no matter which plate is up. That matters: the plates range from a near-black
 * boardroom to a bright dashboard, and type that is legible on one would
 * disappear on the other.
 */

// How long each plate is held. 2500ms was too fast — a plate barely registers
// before the next one is up, and it outraces the slow Ken Burns push it's
// paired with. 6000ms gives each plate room to read and lets that push
// actually feel slow.
const SLIDE_MS = 6000

// The dissolve. Must stay well under SLIDE_MS or a plate never reaches full
// opacity before the next one starts.
const FADE_MS = 700

const slides = [
  {
    src: '/images/hero/hero-1-studio.jpg',
    srcSm: '/images/hero/hero-1-studio@sm.jpg',
    alt: 'The Alvis team working late in the studio, screens showing live campaign dashboards',
    caption: 'Strategy',
    detail: 'Built on data, not guesswork',
  },
  {
    src: '/images/hero/hero-2-analytics.jpg',
    srcSm: '/images/hero/hero-2-analytics@sm.jpg',
    alt: 'An analytics dashboard showing campaign revenue and conversion growth',
    caption: 'Performance',
    detail: 'Every dollar accounted for',
  },
  {
    src: '/images/hero/hero-3-production.jpg',
    srcSm: '/images/hero/hero-3-production@sm.jpg',
    alt: 'A video production set with cinema camera and studio lighting',
    caption: 'Content',
    detail: 'Made to stop the scroll',
  },
  {
    src: '/images/hero/hero-4-brand.jpg',
    srcSm: '/images/hero/hero-4-brand@sm.jpg',
    alt: 'Luxury brand identity collateral laid out on a dark slate desk',
    caption: 'Brand',
    detail: 'Identity that earns trust',
  },
  {
    src: '/images/hero/hero-5-growth.jpg',
    srcSm: '/images/hero/hero-5-growth@sm.jpg',
    alt: 'A boardroom presentation showing sustained growth charts',
    caption: 'Growth',
    detail: 'Results you can measure',
  },
]

/**
 * Bone monotone versions of the client marks, pre-keyed into
 * `public/images/homepage/light/`. The originals are a mix of black-on-white
 * and light-on-dark exports, so no single CSS filter could normalise them —
 * `brightness(0) invert(1)` turned the white-background files into solid
 * rectangles. They are keyed off-line instead and used as-is here.
 */
const logos = [
  { src: '/images/homepage/light/logo-boulevard.png',    alt: 'Boulevard' },
  { src: '/images/homepage/light/logo-depop.png',        alt: 'Depop' },
  { src: '/images/homepage/light/logo-eagleview-1.png',  alt: 'EagleView' },
  { src: '/images/homepage/light/logo-grailed.png',      alt: 'Grailed' },
  { src: '/images/homepage/light/logo-images.png',       alt: 'Jobber' },
  { src: '/images/homepage/light/logo-phorest.png',      alt: 'Phorest' },
  { src: '/images/homepage/light/logo-retool.png',       alt: 'Retool' },
  { src: '/images/homepage/light/logo-servicetitan_logo_black_2.png', alt: 'ServiceTitan' },
  { src: '/images/homepage/light/logo-simpro.png',       alt: 'Simpro' },
  { src: '/images/homepage/light/logo-quoteiq.png',      alt: 'QuoteIQ' },
]

export function HeroCinematic() {
  // Both the outgoing and incoming plate are tracked, because a true crossfade
  // is what produced the visible gap between images: fading one out while
  // fading the other in leaves both near 50% over a near-black ground, and the
  // composite dips dark in the middle of every transition. Instead the outgoing
  // plate is held at full opacity underneath while the incoming one fades in on
  // top of it, so there is never anything but a solid image on screen.
  const [[prev, active], setPair] = useState<[number | null, number]>([null, 0])
  const [reduced, setReduced] = useState(false)
  const fillRefs = useRef<(HTMLDivElement | null)[]>([])

  // The two CTAs used to be magnetic — they translated toward the pointer on
  // hover. Sitting side by side in a flex row with a 16px gap, a 0.32-strength
  // pull was more than enough to slide one button underneath the other, and the
  // pair visibly drifted whenever the pointer crossed the hero. A primary call
  // to action is the last thing on a page that should move away from the
  // cursor, so the effect is gone rather than merely weakened.

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const go = useCallback((index: number) => {
    const next = ((index % slides.length) + slides.length) % slides.length
    setPair(([, current]) => (current === next ? [null, current] : [current, next]))
  }, [])

  // Advance on a timer. Reduced motion parks on the first plate — an
  // unprompted image change is exactly the kind of motion that setting exists
  // to suppress, and the slider carries no information the copy does not.
  useEffect(() => {
    if (reduced) return
    const id = window.setTimeout(() => go(active + 1), SLIDE_MS)
    return () => window.clearTimeout(id)
  }, [active, reduced, go])

  // The progress bar is driven off the same clock as the slide rather than a
  // hardcoded CSS duration, so it can never drift out of sync with the image.
  useEffect(() => {
    if (reduced) return
    const fill = fillRefs.current[active]
    if (!fill) return

    fill.style.transition = 'none'
    fill.style.width = '0%'
    // Force a reflow so the reset is committed before the transition starts.
    void fill.offsetWidth
    fill.style.transition = `width ${SLIDE_MS}ms linear`
    fill.style.width = '100%'

    return () => {
      fill.style.transition = 'none'
      fill.style.width = '0%'
    }
  }, [active, reduced])

  // Preload the next plate so a crossfade never reveals an empty frame.
  useEffect(() => {
    const next = new window.Image()
    next.src = slides[(active + 1) % slides.length].src
  }, [active])

  return (
    <header
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
      style={{ background: '#070B18' }}
    >
      {/* ── Slider ───────────────────────────────────────────────── */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="absolute inset-0"
            style={{
              // The incoming plate fades in on top; the outgoing one stays
              // fully opaque beneath it until it is completely covered. Only
              // the incoming plate animates, so there is no midpoint where two
              // half-transparent images let the dark ground show through.
              opacity: i === active || i === prev ? 1 : 0,
              zIndex: i === active ? 2 : i === prev ? 1 : 0,
              transition: i === active ? `opacity ${FADE_MS}ms cubic-bezier(0.16, 1, 0.3, 1)` : 'none',
            }}
          >
            <picture>
              <source media="(max-width: 768px)" srcSet={slide.srcSm} />
              <img
                src={slide.src}
                alt=""
                className={`h-full w-full object-cover ${
                  i === active && !reduced ? 'ken-burns' : ''
                }`}
                style={
                  {
                    '--kb-duration': `${SLIDE_MS + FADE_MS}ms`,
                    transform: reduced ? 'scale(1.02)' : undefined,
                  } as React.CSSProperties
                }
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'low'}
                decoding="async"
              />
            </picture>
          </div>
        ))}

        {/* Scrim stack. z-index:3 is required on every layer here — the slide
            images above carry explicit z-index (1/2) for the crossfade, and
            CSS paints positioned z-index:auto siblings *before* any sibling
            with a positive z-index regardless of DOM order. Without an
            explicit index these scrims silently painted underneath the
            active image and did nothing; the plates only looked "overlaid"
            where the shipped colours happened to already be dark. */}
        <div
          className="absolute inset-0"
          style={{
            zIndex: 3,
            background:
              'linear-gradient(180deg, rgba(7,11,24,0.92) 0%, rgba(7,11,24,0.45) 34%, rgba(7,11,24,0.72) 78%, #070B18 100%)',
          }}
        />
        {/* Left-to-right floor: opaque enough over the copy column that no
            plate detail (dashboard glare, softbox, neon chart) can compete
            with the type, falling away toward the right where the image is
            meant to read. Held flat (not just gradient) on the left third
            because a gradient alone still let bright hot spots inside that
            column punch through depending on where they happened to sit in
            the source photo. */}
        <div
          className="absolute inset-0"
          style={{
            zIndex: 3,
            background:
              'linear-gradient(90deg, rgba(7,11,24,0.88) 0%, rgba(7,11,24,0.88) 40%, rgba(7,11,24,0.6) 58%, rgba(7,11,24,0.22) 78%, rgba(7,11,24,0.38) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            zIndex: 3,
            background:
              'radial-gradient(120% 90% at 20% 45%, transparent 30%, rgba(7,11,24,0.55) 100%)',
          }}
        />
      </div>

      {/* Ember leak bleeding in from the right, echoing the section seams. */}
      <div className="ember-leak-r bottom-0 h-[34%] opacity-70" aria-hidden="true" />

      {/* ── Prev / next ──────────────────────────────────────────────
          Edge arrows, vertically centred. The progress bars at the foot are
          already operable, but they are small targets that read as an
          indicator rather than a control; these say plainly that the hero can
          be driven by hand. Hidden below md, where they would sit on top of
          the headline. */}
      {[
        { dir: -1, label: 'Previous slide', side: 'left-3 md:left-6', path: 'M15 18l-6-6 6-6' },
        { dir: 1, label: 'Next slide', side: 'right-3 md:right-6', path: 'M9 18l6-6-6-6' },
      ].map(({ dir, label, side, path }) => (
        <button
          key={label}
          type="button"
          onClick={() => go(active + dir)}
          aria-label={label}
          data-cursor="link"
          className={`absolute ${side} top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full transition-all duration-300 md:flex`}
          style={{
            background: 'rgba(7,11,24,0.5)',
            border: '1px solid rgba(244,241,236,0.2)',
            color: '#F4F1EC',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(140,28,43,0.75)'
            e.currentTarget.style.borderColor = '#C0384C'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(7,11,24,0.5)'
            e.currentTarget.style.borderColor = 'rgba(244,241,236,0.2)'
          }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d={path} />
          </svg>
        </button>
      ))}

      {/* ── Copy ─────────────────────────────────────────────────── */}
      <div className="relative z-10 flex flex-1 items-center px-5 pb-8 pt-28 md:px-8 md:pt-32">
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="max-w-2xl lg:max-w-3xl">
            <span
              className="mb-6 inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{
                background: 'rgba(140,28,43,0.12)',
                border: '1px solid rgba(140,28,43,0.35)',
                color: '#A8253A',
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: '#8C1C2B', boxShadow: '0 0 10px 2px rgba(140,28,43,0.8)' }}
              />
              Digital Marketing That Delivers
            </span>

            <SplitReveal
              as="h1"
              trigger="mount"
              delay={0.15}
              stagger={0.09}
              className="font-display font-extrabold uppercase text-display-3xl hero-type-shadow"
              lines={[
                <span key="a" style={{ color: '#F4F1EC' }}>We Don&apos;t Just</span>,
                <span key="b" style={{ color: '#F4F1EC' }}>Market Brands.</span>,
                <span key="c" style={{ color: '#D4485F' }}>We Grow Them.</span>,
              ]}
            />

            <p
              className="mt-6 max-w-xl text-[16px] leading-relaxed md:text-[18px] hero-copy-shadow"
              style={{ color: '#DFE6F2' }}
            >
              Data-driven strategy, creative that earns attention, and campaigns
              measured against revenue — not impressions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                data-cursor="link"
                className="group inline-flex h-14 items-center gap-3 rounded-full py-2 pl-8 pr-2 font-display text-[12px] font-bold uppercase tracking-[0.12em] text-white transition-shadow duration-300"
                style={{
                  background: 'linear-gradient(135deg, #8C1C2B, #6B1220)',
                  boxShadow: '0 18px 44px -14px rgba(140,28,43,0.7)',
                }}
              >
                Get Free Consultation
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45"
                  style={{ background: 'rgba(255,255,255,0.18)' }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </Link>

              <Link
                href="/case-studies"
                data-cursor="link"
                className="inline-flex h-14 items-center gap-3 rounded-full px-8 font-display text-[12px] font-bold uppercase tracking-[0.12em] transition-colors duration-300"
                style={{
                  border: '1px solid rgba(244,241,236,0.28)',
                  color: '#F4F1EC',
                  backdropFilter: 'blur(6px)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#8C1C2B'
                  e.currentTarget.style.background = 'rgba(140,28,43,0.1)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(244,241,236,0.28)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                View Our Work
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom rail ──────────────────────────────────────────── */}
      <div className="relative z-10 px-5 pb-8 md:px-8">
        <div className="mx-auto w-full max-w-[1280px]">
          {/* Slide controls. Buttons, not decoration — the slider is
              keyboard-operable and each control names its plate. */}
          <div className="mb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-3">
              <span
                className="font-mono text-[11px] font-bold tracking-[0.16em]"
                style={{ color: '#C0384C' }}
              >
                {String(active + 1).padStart(2, '0')}
              </span>
              <span
                className="font-mono text-[11px] tracking-[0.16em]"
                style={{ color: '#5D6884' }}
              >
                / {String(slides.length).padStart(2, '0')}
              </span>
              <div className="ml-3 leading-tight">
                <p
                  className="font-display text-[13px] font-bold uppercase tracking-[0.14em]"
                  style={{ color: '#F4F1EC' }}
                >
                  {slides[active].caption}
                </p>
                <p className="text-[12px]" style={{ color: '#9AA5BD' }}>
                  {slides[active].detail}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${slide.caption}`}
                  aria-current={i === active}
                  className="slide-bar w-12 rounded-full transition-opacity duration-300 sm:w-16"
                  style={{ opacity: i === active ? 1 : 0.55 }}
                >
                  <div
                    ref={(node) => {
                      fillRefs.current[i] = node
                    }}
                    className="slide-bar-fill rounded-full"
                    style={i === active && reduced ? { width: '100%' } : undefined}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Social proof, inside the first viewport by design. */}
          <div className="border-t pt-6" style={{ borderColor: 'rgba(244,241,236,0.1)' }}>
            <p
              className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: '#5D6884' }}
            >
              Trusted by teams at
            </p>
            <Marquee duration={38} className="w-full">
              {logos.map((logo) => (
                <img
                  key={logo.src}
                  src={logo.src}
                  alt={logo.alt}
                  className="mr-16 h-6 w-auto opacity-40 transition-opacity duration-300 hover:opacity-95 md:h-7"
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </header>
  )
}
