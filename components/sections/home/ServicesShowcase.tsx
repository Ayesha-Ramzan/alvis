'use client'

import Link from 'next/link'
import { useCallback, useRef, useState } from 'react'
import { services as servicesData } from '@/data/services'
import { SplitReveal } from '@/components/animations/SplitReveal'

/**
 * Services, as an interactive index rather than a card grid.
 *
 * The old version was nine identical bordered cards in a 3-column grid whose
 * whole interaction budget was a 4px lift on hover — the single most
 * "template" thing on the page. This replaces it with the editorial pattern
 * the reference sites use: full-width rows separated by hairlines, where
 * hovering a row sweeps an ember fill across it and slides the title, while a
 * preview image resolves in a panel beside them.
 *
 * That panel used to be a 380x240 card that tracked the cursor, floating
 * absolutely over the section. Two things were wrong with it: it sat on top of
 * the rows, hiding the very titles the visitor was reading, and because it
 * chased the pointer it swept across the whole section as if it had come loose.
 *
 * It now occupies a reserved column of its own to the right of the rows, so the
 * grid guarantees it can never cover anything. It is sticky within the section
 * so it stays beside whichever row is being read, and it is only visible while
 * a row is actually hovered — a panel parked there permanently reads as a fixed
 * illustration rather than a response to what the pointer is doing. The track
 * stays reserved either way, so fading it in never shifts the rows.
 *
 * Below `lg` there is no hover to speak of and no room for two columns, so the
 * rows run full width and the panel is dropped entirely.
 */

const IMAGES: Record<string, string> = {
  'seo': '/images/hero/hero-2-analytics@sm.jpg',
  'social-media-marketing': '/images/services/social-media.jpg',
  'orm': '/images/services/reputation.jpg',
  'digital-marketing': '/images/services/digital-marketing.jpg',
  'web-development': '/images/services/web-development.jpg',
  'app-development': '/images/services/app-development.jpg',
  'ai-automation': '/images/services/ai-automation.jpg',
  'graphic-design': '/images/hero/hero-4-brand@sm.jpg',
  'video-production': '/images/hero/hero-3-production@sm.jpg',
}

// 360px column at a 4:3 ratio.
const PANEL_H = 270

export function ServicesShowcase() {
  const [hovered, setHovered] = useState<number | null>(null)

  // The panel is hidden at rest and only appears under an actual hover. Its
  // grid track stays reserved regardless, so it fades in place rather than
  // pushing the rows sideways.
  const rowsRef = useRef<HTMLDivElement>(null)
  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [panelY, setPanelY] = useState(0)

  // The panel used to be `sticky top-28`, which pinned it to the top of the
  // viewport: hovering row seven put its image up beside row one. It now
  // travels to sit level with whichever row is under the pointer, clamped so it
  // can never escape the rows it belongs to.
  const onEnter = useCallback((idx: number) => {
    setHovered(idx)
    const row = rowRefs.current[idx]
    const rows = rowsRef.current
    if (!row || !rows) return
    const centred = row.offsetTop + row.offsetHeight / 2 - PANEL_H / 2
    const maxY = Math.max(0, rows.offsetHeight - PANEL_H)
    setPanelY(Math.min(Math.max(0, centred), maxY))
  }, [])

  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: '#FFFFFF' }}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="ember-leak-l top-0 h-[26%] opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span
              className="mb-5 block font-mono text-[10px] font-bold uppercase tracking-[0.24em]"
              style={{ color: '#8C1C2B' }}
            >
              What We Do
            </span>
            <SplitReveal
              as="h2"
              className="font-display text-display-lg font-extrabold uppercase"
              lines={[
                <span key="a" style={{ color: '#0F1E3D' }}>Nine ways we</span>,
                <span key="b" style={{ color: '#0F1E3D' }}>
                  move the <span style={{ color: '#8C1C2B' }}>number</span>
                </span>,
              ]}
            />
          </div>

          <Link
            href="/services"
            data-cursor="link"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full py-2 pl-7 pr-2 font-display text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 md:self-auto"
            style={{ border: '1px solid #E3E8F0', color: '#0F1E3D' }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#8C1C2B')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#E3E8F0')}
          >
            All Services
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45"
              style={{ background: '#8C1C2B', color: '#fff' }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Rows, then the preview column on the right. The explicit 360px
            track reserves the panel's space whether or not it is showing, so
            nothing reflows as it fades in and the rows can never run under it. */}
        <div className="lg:grid lg:grid-cols-[1fr_360px] lg:items-start lg:gap-12">
          {/* Rows */}
          {/* `relative` is load-bearing: offsetTop is measured from the nearest
              positioned ancestor. Without it the rows resolved against the
              <section>, so every row's offset carried the section padding and
              the whole header block, and the panel sat a few hundred pixels
              below the row it belonged to. */}
          <div ref={rowsRef} className="relative" style={{ borderTop: '1px solid #E3E8F0' }}>
          {servicesData.map((service, idx) => {
            const active = hovered === idx
            return (
              <Link
                key={service.slug}
                href="/services"
                data-cursor="view"
                ref={(el) => { rowRefs.current[idx] = el }}
                onMouseEnter={() => onEnter(idx)}
                className="group relative block overflow-hidden"
                style={{ borderBottom: '1px solid #E3E8F0' }}
              >
                {/* Ember fill, wiping in from the left */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left transition-transform duration-[550ms]"
                  style={{
                    background: 'linear-gradient(90deg, #6B1220, #8C1C2B)',
                    transform: active ? 'scaleX(1)' : 'scaleX(0)',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                <div className="relative flex items-center gap-5 py-7 md:gap-10 md:py-9">
                  <span
                    className="w-9 shrink-0 font-mono text-[11px] font-bold tracking-[0.14em] transition-colors duration-300"
                    style={{ color: active ? 'rgba(255,241,242,0.75)' : '#5C6E93' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <h3
                    className="min-w-0 flex-1 font-display text-[22px] font-extrabold uppercase leading-tight tracking-tight transition-transform duration-[550ms] md:text-[34px] lg:text-[38px]"
                    style={{
                      color: active ? '#FFF5F6' : '#0F1E3D',
                      transform: active ? 'translateX(14px)' : 'translateX(0)',
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="hidden max-w-xs text-[13px] leading-relaxed transition-colors duration-300 lg:block"
                    style={{ color: active ? 'rgba(255,241,242,0.9)' : '#33456B' }}
                  >
                    {service.shortDesc}
                  </p>

                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-[450ms]"
                    style={{
                      border: `1px solid ${active ? 'rgba(255,241,242,0.9)' : '#E3E8F0'}`,
                      color: active ? '#FFF5F6' : '#33456B',
                      transform: active ? 'rotate(45deg)' : 'rotate(0deg)',
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </span>
                </div>

                {/* Mobile: the preview cannot follow a cursor, so it rides inline. */}
                <div className="relative -mt-1 pb-7 lg:hidden">
                  <p className="text-[13px] leading-relaxed" style={{ color: '#33456B' }}>
                    {service.shortDesc}
                  </p>
                </div>
                </Link>
              )
            })}
          </div>

          {/* Preview panel — right column, sticky, and only visible while a row
              is actually hovered. Its space is reserved either way, so fading
              it in cannot shift the rows beside it. */}
          <aside aria-hidden="true" className="relative hidden lg:block">
            <div
              className="absolute inset-x-0 top-0 aspect-[4/3] w-full overflow-hidden rounded-2xl"
              style={{
                border: '1px solid #E3E8F0',
                boxShadow: '0 30px 60px -30px rgba(15,30,61,0.28)',
                opacity: hovered === null ? 0 : 1,
                transform: `translateY(${panelY}px)`,
                transition:
                  'transform 620ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {servicesData.map((service, idx) => (
                <img
                  key={service.slug}
                  src={IMAGES[service.slug]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                  style={{
                    opacity: hovered === idx ? 1 : 0,
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                  loading="lazy"
                  decoding="async"
                />
              ))}
              {/* Just enough wash to seat the caption; the image itself stays
                  legible, which is the whole point of showing it. */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(7,11,24,0) 45%, rgba(7,11,24,0.88) 100%)',
                }}
              />
              {/* Pinned light: this caption sits on a scrim over photography,
                  which is dark whatever the page theme is. */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]"
                  style={{ color: '#FF8A99' }}
                >
                  {String((hovered ?? 0) + 1).padStart(2, '0')}
                </span>
                <p
                  className="mt-1 font-display text-[17px] font-extrabold uppercase leading-tight"
                  style={{ color: '#FFFFFF' }}
                >
                  {servicesData[hovered ?? 0].title}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
