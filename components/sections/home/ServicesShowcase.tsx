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
 * hovering a row sweeps an ember fill across it, slides the title, and floats
 * a preview image that tracks the cursor.
 *
 * The preview is positioned with a direct style write inside a rAF rather than
 * React state. Routing pointer coordinates through a re-render on every
 * mousemove would re-render nine rows per frame; writing the transform
 * straight to the node keeps it on one element and off the reconciler.
 *
 * Below `lg` there is no hover to speak of, so rows collapse to stacked cards
 * with the image shown inline.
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

export function ServicesShowcase() {
  const [hovered, setHovered] = useState<number | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number | null>(null)

  const onPointerMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const node = previewRef.current
    if (!node) return
    const { clientX, clientY } = e
    if (frameRef.current) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null
      const rect = node.parentElement?.getBoundingClientRect()
      if (!rect) return
      node.style.transform = `translate3d(${clientX - rect.left - 190}px, ${
        clientY - rect.top - 120
      }px, 0)`
    })
  }, [])

  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: '#070B18' }}
      onMouseMove={onPointerMove}
      onMouseLeave={() => setHovered(null)}
    >
      <div className="ember-leak-l top-0 h-[26%] opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span
              className="mb-5 block font-mono text-[10px] font-bold uppercase tracking-[0.24em]"
              style={{ color: '#E11D35' }}
            >
              What We Do
            </span>
            <SplitReveal
              as="h2"
              className="font-display text-display-lg font-extrabold uppercase"
              lines={[
                <span key="a" style={{ color: '#F4F1EC' }}>Nine ways we</span>,
                <span key="b" style={{ color: '#F4F1EC' }}>
                  move the <span style={{ color: '#E11D35' }}>number</span>
                </span>,
              ]}
            />
          </div>

          <Link
            href="/services"
            data-cursor="link"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full py-2 pl-7 pr-2 font-display text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-300 md:self-auto"
            style={{ border: '1px solid #1E2942', color: '#F4F1EC' }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#E11D35')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#1E2942')}
          >
            All Services
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45"
              style={{ background: '#E11D35', color: '#fff' }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </Link>
        </div>

        {/* Rows */}
        <div style={{ borderTop: '1px solid #1E2942' }}>
          {servicesData.map((service, idx) => {
            const active = hovered === idx
            return (
              <Link
                key={service.slug}
                href="/services"
                data-cursor="view"
                onMouseEnter={() => setHovered(idx)}
                className="group relative block overflow-hidden"
                style={{ borderBottom: '1px solid #1E2942' }}
              >
                {/* Ember fill, wiping in from the left */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left transition-transform duration-[550ms]"
                  style={{
                    background: 'linear-gradient(90deg, #B7102A, #E11D35)',
                    transform: active ? 'scaleX(1)' : 'scaleX(0)',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                />

                <div className="relative flex items-center gap-5 py-7 md:gap-10 md:py-9">
                  <span
                    className="w-9 shrink-0 font-mono text-[11px] font-bold tracking-[0.14em] transition-colors duration-300"
                    style={{ color: active ? 'rgba(255,241,242,0.75)' : '#5D6884' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <h3
                    className="min-w-0 flex-1 font-display text-[22px] font-extrabold uppercase leading-tight tracking-tight transition-transform duration-[550ms] md:text-[34px] lg:text-[38px]"
                    style={{
                      color: active ? '#FFF1F2' : '#F4F1EC',
                      transform: active ? 'translateX(14px)' : 'translateX(0)',
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="hidden max-w-xs text-[13px] leading-relaxed transition-colors duration-300 lg:block"
                    style={{ color: active ? 'rgba(255,241,242,0.9)' : '#9AA5BD' }}
                  >
                    {service.shortDesc}
                  </p>

                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-[450ms]"
                    style={{
                      border: `1px solid ${active ? 'rgba(255,241,242,0.9)' : '#1E2942'}`,
                      color: active ? '#FFF1F2' : '#9AA5BD',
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
                  <p className="text-[13px] leading-relaxed" style={{ color: '#9AA5BD' }}>
                    {service.shortDesc}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Cursor-tracked preview. One node, reused across all nine rows. */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-20 hidden lg:block"
        style={{ willChange: 'transform' }}
      >
        <div
          className="relative h-[240px] w-[380px] overflow-hidden rounded-2xl transition-all duration-500"
          style={{
            opacity: hovered === null ? 0 : 1,
            transform: `scale(${hovered === null ? 0.86 : 1})`,
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '0 40px 90px -30px rgba(0,0,0,0.9)',
            border: '1px solid rgba(244,241,236,0.14)',
          }}
        >
          {servicesData.map((service, idx) => (
            <img
              key={service.slug}
              src={IMAGES[service.slug]}
              alt=""
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
              style={{ opacity: hovered === idx ? 1 : 0 }}
              loading="lazy"
              decoding="async"
            />
          ))}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(7,11,24,0.1), rgba(7,11,24,0.55))' }}
          />
        </div>
      </div>
    </section>
  )
}
