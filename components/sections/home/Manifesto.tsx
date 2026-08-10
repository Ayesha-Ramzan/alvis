'use client'

import { useEffect, useRef } from 'react'
import { companyStats } from '@/lib/site'

/**
 * Scroll-scrubbed manifesto — the bone band that lets the page breathe.
 *
 * Words resolve from faint to ink as the section travels through the viewport,
 * so reading pace and scroll pace are the same thing. It is the one moment on
 * the page with no cards, no images and nothing to click, which is exactly why
 * it reads as confidence rather than filler.
 *
 * Words start **fully visible** and the scrub only lowers opacity for the ones
 * still ahead of the playhead. If ScrollTrigger never initialises, the
 * statement is simply legible and static — it can never end up as a blank
 * section, which is the failure mode this codebase has been bitten by before.
 */

const STATEMENT =
  'Most agencies sell you activity. Reports, impressions, vanity metrics. ' +
  'We sell outcomes — the kind your finance team can find on a balance sheet. ' +
  'Every campaign we run is built backwards from the number you need to hit.'

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const words = Array.from(section.querySelectorAll<HTMLElement>('[data-word]'))
    if (!words.length) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)

        gsap.set(words, { opacity: 0.14 })
        const tween = gsap.to(words, {
          opacity: 1,
          ease: 'none',
          stagger: 0.5,
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 62%',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        cleanup = () => {
          tween.scrollTrigger?.kill()
          tween.kill()
          gsap.set(words, { clearProps: 'opacity' })
        }
      },
    )

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return (
    <section
      id="why"
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-36"
      style={{ background: '#F4F1EC' }}
    >
      <div className="relative mx-auto max-w-[1100px] px-5 md:px-8">
        <span
          className="mb-10 inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em]"
          style={{ background: '#EAE5DD', color: '#B7102A' }}
        >
          Why Alvis
        </span>

        <p
          className="font-display font-bold"
          style={{
            fontSize: 'clamp(1.5rem, 3.4vw, 2.9rem)',
            lineHeight: 1.28,
            letterSpacing: '-0.025em',
            color: '#0A1024',
          }}
        >
          {STATEMENT.split(' ').map((word, i) => (
            <span key={`${word}-${i}`} data-word className="inline-block">
              {word}
              {' '}
            </span>
          ))}
        </p>

        {/* Proof points. The statement makes a claim; these answer "says who?"
            immediately underneath it, which is where a reader hesitates. */}
        <div
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4"
          style={{ borderTop: '1px solid #DED7CC', paddingTop: '3rem' }}
        >
          {[
            { value: companyStats.yearsExperience, label: 'Years in market' },
            { value: companyStats.projectsCompleted, label: 'Projects delivered' },
            { value: companyStats.happyClients, label: 'Clients served' },
            { value: companyStats.averageRoi, label: 'Average client ROI' },
          ].map((stat) => (
            <div key={stat.label}>
              <p
                className="font-display font-extrabold leading-none"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#B7102A', letterSpacing: '-0.04em' }}
              >
                {stat.value}
              </p>
              <p
                className="mt-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
                style={{ color: '#4A5468' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
