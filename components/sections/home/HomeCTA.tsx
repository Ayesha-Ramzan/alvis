'use client'

import Link from 'next/link'
import { useMagnetic } from '@/components/animations/useMagnetic'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { contactEmail, contactPhone, contactPhoneHref } from '@/lib/site'

/**
 * Closing call to action.
 *
 * One decision, stated once, with a magnetic primary button and the phone and
 * email underneath for people who would rather not fill anything in. The
 * ember bloom behind the headline makes this read as the end of the page
 * rather than another section.
 */
export function HomeCTA() {
  const ctaRef = useMagnetic<HTMLAnchorElement>({ strength: 0.38, padding: 90 })

  return (
    <section id="start" className="relative overflow-hidden py-28 md:py-40" style={{ background: '#0C1223' }}>
      <div
        className="ember-bloom left-1/2 top-1/2 h-[540px] w-[900px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />
      <div className="ember-leak-l bottom-0 h-[38%] opacity-45" aria-hidden="true" />
      <div className="ember-leak-r top-0 h-[38%] opacity-45" aria-hidden="true" />

      <div className="relative mx-auto max-w-[900px] px-5 text-center md:px-8">
        <span
          className="mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em]"
          style={{
            background: 'rgba(225,29,53,0.12)',
            border: '1px solid rgba(225,29,53,0.35)',
            color: '#FF6B7A',
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: '#E11D35', boxShadow: '0 0 10px 2px rgba(225,29,53,0.8)' }}
          />
          Taking on new clients
        </span>

        <SplitReveal
          as="h2"
          className="font-display font-extrabold uppercase text-display-2xl"
          lineClassName="text-center"
          lines={[
            <span key="a" style={{ color: '#F4F1EC' }}>Let&apos;s build</span>,
            <span key="b" style={{ color: '#E11D35' }}>something big.</span>,
          ]}
        />

        <p
          className="mx-auto mt-7 max-w-xl text-[16px] leading-relaxed md:text-[18px]"
          style={{ color: '#9AA5BD' }}
        >
          Tell us the number you need to hit. We will tell you, honestly,
          whether we can get you there and what it takes.
        </p>

        <div className="mt-11 flex flex-col items-center gap-8">
          <Link
            ref={ctaRef}
            href="/contact"
            data-cursor="link"
            className="group inline-flex items-center gap-3 rounded-full py-2.5 pl-9 pr-2.5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-shadow duration-300"
            style={{
              background: 'linear-gradient(135deg, #E11D35, #B7102A)',
              boxShadow: '0 22px 55px -16px rgba(225,29,53,0.8)',
            }}
          >
            Book a Free Consultation
            <span
              data-magnetic-child
              className="flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45"
              style={{ background: 'rgba(255,255,255,0.18)' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </Link>

          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-8">
            <a
              href={`tel:${contactPhoneHref}`}
              data-cursor="link"
              className="link-underline font-mono text-[12px] tracking-[0.1em]"
              style={{ color: '#9AA5BD' }}
            >
              {contactPhone}
            </a>
            <a
              href={`mailto:${contactEmail}`}
              data-cursor="link"
              className="link-underline font-mono text-[12px] tracking-[0.1em]"
              style={{ color: '#9AA5BD' }}
            >
              {contactEmail}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
