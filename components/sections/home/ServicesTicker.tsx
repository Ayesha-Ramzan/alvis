'use client'

import { Marquee } from '@/components/animations/Marquee'

/**
 * Full-bleed ember ticker.
 *
 * Two jobs. It seams the hero into the page — without it, a full-bleed
 * photograph butting straight into a content section reads as two unrelated
 * pages stacked. And it is the first unmistakably *designed* element a visitor
 * meets, which is what buys their attention for everything below.
 */

const WORDS = [
  'SEO',
  'Paid Media',
  'Social Media',
  'Brand Identity',
  'Web Development',
  'App Development',
  'AI Automation',
  'Video Production',
  'Reputation Management',
]

export function ServicesTicker() {
  return (
    <section
      aria-label="What we do"
      className="relative overflow-hidden py-5"
      style={{ background: 'linear-gradient(90deg, #6B1220, #8C1C2B 45%, #6B1220)' }}
    >
      <Marquee duration={44} fade={false} pauseOnHover={false}>
        {WORDS.map((word) => (
          <span key={word} className="flex items-center">
            <span
              className="whitespace-nowrap font-display text-[15px] font-extrabold uppercase tracking-[0.16em] md:text-[17px]"
              style={{ color: '#FFF5F6' }}
            >
              {word}
            </span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="mx-8 shrink-0 md:mx-10"
              style={{ color: 'rgba(255,241,242,0.55)' }}
            >
              <path d="M12 2 15 9l7 3-7 3-3 7-3-7-7-3 7-3z" />
            </svg>
          </span>
        ))}
      </Marquee>
    </section>
  )
}
