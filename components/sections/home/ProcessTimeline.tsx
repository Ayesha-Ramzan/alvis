'use client'

import { useEffect, useRef } from 'react'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { useScrollRevealGroup } from '@/components/animations/useScrollReveal'

/**
 * The engagement process, as a timeline whose connector draws itself on scroll.
 *
 * This replaces `ProcessCascading`, whose desktop layout absolutely positioned
 * four cards through CSS custom properties and then drew dashed SVG arrows at
 * hardcoded percentage x-values that had to be kept in sync by hand. Rewording
 * a step so it wrapped to a different number of lines silently misaligned the
 * arrows. There are no shared magic numbers here: the cards lay out in a normal
 * grid and the connector is a single horizontal rule revealed by animating
 * `scaleX`, so it cannot drift out of alignment with anything.
 *
 * The rule starts fully drawn and is only scaled back once JS confirms it can
 * animate, so a failed animation leaves a complete timeline rather than an
 * invisible one.
 */

const iconStroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

const steps = [
  {
    num: '01',
    duration: '1 Week',
    title: 'Discover',
    desc: 'We audit your market, your funnel and your competitors, and find where the money is actually leaking.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" {...iconStroke}>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4.3-4.3" />
      </svg>
    ),
  },
  {
    num: '02',
    duration: '1–2 Weeks',
    title: 'Strategy',
    desc: 'A written plan with named channels, budgets and targets — built backwards from the number you need.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" {...iconStroke}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    num: '03',
    duration: '2–4 Weeks',
    title: 'Execute',
    desc: 'Creative, build and launch. Everything ships instrumented, so performance is measurable from day one.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" {...iconStroke}>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91 0z" />
        <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      </svg>
    ),
  },
  {
    num: '04',
    duration: 'Ongoing',
    title: 'Compound',
    desc: 'Monthly reporting against the plan, and reinvestment into whatever the data says is working hardest.',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" {...iconStroke}>
        <line x1="6" y1="20" x2="6" y2="14" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="18" y1="20" x2="18" y2="10" />
      </svg>
    ),
  },
]

export function ProcessTimeline() {
  const railRef = useRef<HTMLDivElement>(null)
  const cardsRef = useScrollRevealGroup<HTMLDivElement>({ stagger: 0.1, y: 36 })

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)

        gsap.set(rail, { scaleX: 0, transformOrigin: 'left center' })
        const tween = gsap.to(rail, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rail.parentElement,
            start: 'top 78%',
            end: 'bottom 60%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        })

        cleanup = () => {
          tween.scrollTrigger?.kill()
          tween.kill()
          gsap.set(rail, { clearProps: 'transform' })
        }
      },
    )

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <section id="process" className="relative overflow-hidden py-24 md:py-32" style={{ background: '#0C1223' }}>
      <div className="ember-leak-r top-0 h-[24%] opacity-35" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="mb-16 max-w-2xl">
          <span
            className="mb-5 block font-mono text-[10px] font-bold uppercase tracking-[0.24em]"
            style={{ color: '#E11D35' }}
          >
            How We Work
          </span>
          <SplitReveal
            as="h2"
            className="font-display text-display-lg font-extrabold uppercase"
            lines={[
              <span key="a" style={{ color: '#F4F1EC' }}>Four steps.</span>,
              <span key="b" style={{ color: '#F4F1EC' }}>
                No <span style={{ color: '#E11D35' }}>mystery</span>.
              </span>,
            ]}
          />
          <p className="mt-6 max-w-lg text-[16px] leading-relaxed" style={{ color: '#9AA5BD' }}>
            You will always know what we are doing, what it costs, and what it
            is supposed to produce.
          </p>
        </div>

        {/* Connector rail. Sits behind the nodes; hidden below md where the
            timeline stacks vertically and a horizontal rule makes no sense. */}
        <div className="relative hidden md:block">
          <div
            className="absolute left-0 right-0 top-[26px] h-px"
            style={{ background: '#1E2942' }}
            aria-hidden="true"
          />
          <div
            ref={railRef}
            className="absolute left-0 right-0 top-[26px] h-px"
            style={{ background: 'linear-gradient(90deg, #B7102A, #E11D35)' }}
            aria-hidden="true"
          />
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {steps.map((step) => (
            <div key={step.num} className="relative">
              {/* Node */}
              <div
                className="mb-7 flex h-[52px] w-[52px] items-center justify-center rounded-full"
                style={{
                  background: '#0C1223',
                  border: '1px solid #1E2942',
                  color: '#E11D35',
                }}
              >
                {step.icon}
              </div>

              <div className="mb-4 flex items-center gap-3">
                <span
                  className="font-mono text-[11px] font-bold tracking-[0.16em]"
                  style={{ color: '#E11D35' }}
                >
                  {step.num}
                </span>
                <span
                  className="rounded-full px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em]"
                  style={{ background: '#121A2E', color: '#9AA5BD' }}
                >
                  {step.duration}
                </span>
              </div>

              <h3
                className="mb-3 font-display text-[22px] font-extrabold uppercase tracking-tight"
                style={{ color: '#F4F1EC' }}
              >
                {step.title}
              </h3>
              <p className="text-[14px] leading-relaxed" style={{ color: '#9AA5BD' }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
