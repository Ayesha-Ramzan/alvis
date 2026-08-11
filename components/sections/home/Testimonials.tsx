'use client'

import { useCallback, useEffect, useState } from 'react'
import { testimonials } from '@/data/testimonials'
import { SplitReveal } from '@/components/animations/SplitReveal'

/**
 * One testimonial at a time, on the bone band.
 *
 * Deliberately not a wall of cards. Testing consistently finds that a single
 * well-chosen, clearly-attributed quote outperforms a grid of them — a grid
 * gets skimmed as decoration, whereas one large quote gets read. The rail
 * underneath lets a sceptical visitor sample the others without turning the
 * section into wallpaper.
 *
 * Attribution uses monograms rather than photographs. The stock portraits in
 * `public/images/testimonials/` are of different people than the names in
 * `data/testimonials.ts`, and putting a stranger's face next to a real
 * client's name is a straightforward misrepresentation.
 */

const ROTATE_MS = 3000

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  const go = useCallback((i: number) => {
    setActive(((i % testimonials.length) + testimonials.length) % testimonials.length)
  }, [])

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => go(active + 1), ROTATE_MS)
    return () => window.clearTimeout(id)
  }, [active, paused, go])

  const current = testimonials[active]

  return (
    <section
      id="clients"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: '#0F1E3D' }}
    >
      <div className="relative mx-auto max-w-[1100px] px-5 md:px-8">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span
              className="mb-5 block font-mono text-[10px] font-bold uppercase tracking-[0.24em]"
              style={{ color: '#E88A99' }}
            >
              Client Words
            </span>
            <SplitReveal
              as="h2"
              className="font-display text-display-lg font-extrabold uppercase"
              lines={[
                <span key="a" style={{ color: '#F5F8FD' }}>
                  Don&apos;t take <span style={{ color: '#E88A99' }}>our</span>
                </span>,
                <span key="b" style={{ color: '#F5F8FD' }}>word for it.</span>,
              ]}
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300"
              style={{ border: '1px solid #2C3E68', color: '#F5F8FD' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#6B1220')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#2C3E68')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next testimonial"
              className="flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300"
              style={{ border: '1px solid #2C3E68', color: '#F5F8FD' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#6B1220')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#2C3E68')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <figure
          className="relative rounded-3xl p-8 md:p-14"
          // The card sits inside the navy band and carries light type. Mapping
          // its surface to paper left white quote text on a white card — the
          // testimonial was completely invisible.
          style={{ background: '#16264A', border: '1px solid #2C3E68' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <svg
            width="52"
            height="52"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="mb-7 opacity-15"
            style={{ color: '#E88A99' }}
          >
            <path d="M9.5 5C6.46 5 4 7.46 4 10.5S6.46 16 9.5 16c.17 0 .33-.01.5-.03C9.36 17.7 7.6 19 5.5 19v2c4.14 0 7.5-3.36 7.5-7.5v-3C13 7.46 10.54 5 9.5 5zm10 0C16.46 5 14 7.46 14 10.5S16.46 16 19.5 16c.17 0 .33-.01.5-.03-.64 1.73-2.4 3.03-4.5 3.03v2c4.14 0 7.5-3.36 7.5-7.5v-3C23 7.46 20.54 5 19.5 5z" />
          </svg>

          {/* aria-live so a screen reader is told when the quote rotates. */}
          <blockquote aria-live="polite" className="min-h-[168px] md:min-h-[196px]">
            <p
              className="font-display font-bold transition-opacity duration-500"
              style={{
                fontSize: 'clamp(1.15rem, 2.2vw, 1.85rem)',
                lineHeight: 1.42,
                letterSpacing: '-0.02em',
                color: '#F5F8FD',
              }}
            >
              {current.quote}
            </p>
          </blockquote>

          <figcaption className="mt-8 flex items-center gap-4" style={{ borderTop: '1px solid #1B2D55', paddingTop: '1.75rem' }}>
            <span
              className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-extrabold"
              style={{ height: 52, width: 52, background: '#6B1220', color: '#FFF' }}
              aria-hidden="true"
            >
              {initials(current.name)}
            </span>
            <div>
              <p className="font-display text-[15px] font-bold" style={{ color: '#F5F8FD' }}>
                {current.name}
              </p>
              <p className="text-[13px]" style={{ color: '#A9B7D2' }}>
                {current.title}, {current.company}
              </p>
            </div>
          </figcaption>
        </figure>

        {/* Rail */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Read the testimonial from ${t.name}, ${t.company}`}
              aria-current={i === active}
              className="flex h-11 w-11 items-center justify-center rounded-full font-display text-[12px] font-bold transition-all duration-300"
              style={{
                background: i === active ? '#6B1220' : '#1B2D55',
                color: i === active ? '#FFF' : '#A9B7D2',
                transform: i === active ? 'scale(1.06)' : 'scale(1)',
              }}
            >
              {initials(t.name)}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
