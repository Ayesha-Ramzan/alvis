'use client'

import Link from 'next/link'
import { caseStudies } from '@/data/caseStudies'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { useScrollRevealGroup } from '@/components/animations/useScrollReveal'

/**
 * Selected work.
 *
 * Four case studies in an asymmetric grid — two wide, two narrow — because a
 * uniform 3-up grid of equal rectangles is the visual signature of a template.
 * Each card is an image that scales inside a fixed frame on hover while the
 * caption block lifts, so the motion happens *inside* the card rather than the
 * whole card sliding around.
 *
 * The headline result is pulled onto the card itself. A visitor scanning this
 * section should be able to read "+300% online orders" without opening
 * anything, because most never will.
 */

const FEATURED = [
  'rici-melion-luxury-fashion',
  'karahi-boys-ajax-expansion',
  'stacklane-saas-growth',
  'osmows-shawarma-expansion',
]

export function PortfolioPreview() {
  const gridRef = useScrollRevealGroup<HTMLDivElement>({ stagger: 0.09, y: 40 })

  // Fall back to the first four so the section is never empty if a slug is
  // renamed in the data file.
  const picked = FEATURED.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(
    (c): c is (typeof caseStudies)[number] => Boolean(c),
  )
  const shown = (picked.length === 4 ? picked : caseStudies.slice(0, 4))

  return (
    <section id="work" className="relative overflow-hidden py-24 md:py-32" style={{ background: '#070B18' }}>
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span
              className="mb-5 block font-mono text-[10px] font-bold uppercase tracking-[0.24em]"
              style={{ color: '#E11D35' }}
            >
              Selected Work
            </span>
            <SplitReveal
              as="h2"
              className="font-display text-display-lg font-extrabold uppercase"
              lines={[
                <span key="a" style={{ color: '#F4F1EC' }}>Proof, not</span>,
                <span key="b" style={{ color: '#E11D35' }}>promises.</span>,
              ]}
            />
          </div>

          <Link
            href="/case-studies"
            data-cursor="link"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full py-2 pl-7 pr-2 font-display text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-300"
            style={{ border: '1px solid #1E2942', color: '#F4F1EC' }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#E11D35')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#1E2942')}
          >
            All Case Studies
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

        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {shown.map((study, idx) => {
            // 0 and 3 run wide, 1 and 2 narrow — an asymmetric rhythm rather
            // than four identical tiles.
            const wide = idx === 0 || idx === 3
            const headline = study.results[0]

            return (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                data-cursor="view"
                className={`group relative flex flex-col overflow-hidden rounded-2xl ${
                  wide ? 'md:col-span-7' : 'md:col-span-5'
                }`}
                style={{ border: '1px solid #1E2942', background: '#0C1223' }}
              >
                {/* Fills the grid row rather than holding a fixed aspect: the
                    wide and narrow cards share a row, so a fixed ratio left the
                    narrow one short and opened a dead gap beneath its image. */}
                <div className="relative min-h-[300px] flex-1 overflow-hidden md:min-h-[380px]">
                  {/* These covers are dense infographic sheets, not portfolio
                      photography. Shown at full strength four of them together
                      read as noise and fight the typography, so at rest they
                      sit back as texture and resolve on hover — which also
                      gives the card something to reward interaction with. */}
                  <img
                    src={study.coverImage}
                    alt={`${study.client} — ${study.title}`}
                    className="h-full w-full object-cover object-top opacity-45 transition-all duration-[900ms] group-hover:scale-[1.05] group-hover:opacity-100"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                    loading="lazy"
                    decoding="async"
                  />
                  {/* Navy wash, lifted on hover so the work comes forward. */}
                  <div
                    className="absolute inset-0 transition-opacity duration-[900ms] group-hover:opacity-40"
                    style={{ background: 'rgba(7,11,24,0.55)' }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(7,11,24,0.35) 0%, rgba(7,11,24,0.05) 38%, rgba(7,11,24,0.78) 76%, rgba(7,11,24,0.97) 100%)',
                    }}
                  />

                  {headline && (
                    <div className="absolute left-5 top-5 rounded-full px-3.5 py-1.5" style={{ background: 'rgba(225,29,53,0.92)' }}>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                        {headline.value} {headline.metric}
                      </span>
                    </div>
                  )}

                  <span
                    className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full transition-all duration-500 group-hover:rotate-45"
                    style={{
                      background: 'rgba(7,11,24,0.6)',
                      border: '1px solid rgba(244,241,236,0.25)',
                      color: '#F4F1EC',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M9 7h8v8" />
                    </svg>
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p
                      className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                      style={{ color: '#FF6B7A' }}
                    >
                      {study.category}
                    </p>
                    <h3
                      className="font-display text-[19px] font-extrabold uppercase leading-tight tracking-tight md:text-[23px]"
                      style={{ color: '#F4F1EC' }}
                    >
                      {study.client}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-snug" style={{ color: '#9AA5BD' }}>
                      {study.title}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
