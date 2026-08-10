'use client'

import { useScrollReveal, useScrollRevealGroup } from '@/components/animations/useScrollReveal'

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We analyze your business, audience and competitors.',
    color: '#8C1C2B',
    chip: 'rgba(225,29,53,0.12)',
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.35-4.35" />
      </>
    ),
  },
  {
    num: '02',
    title: 'Strategize',
    desc: 'We create a customized strategy tailored to your goals.',
    color: '#8C1C2B',
    chip: 'rgba(225,29,53,0.12)',
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </>
    ),
  },
  {
    num: '03',
    title: 'Execute',
    desc: 'Our team implements the plan with precision and creativity.',
    color: '#8C1C2B',
    chip: 'rgba(225,29,53,0.12)',
    icon: <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />,
  },
  {
    num: '04',
    title: 'Optimize',
    desc: 'We continuously monitor and optimize for better performance.',
    color: '#8C1C2B',
    chip: 'rgba(225,29,53,0.12)',
    icon: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  },
  {
    num: '05',
    title: 'Grow',
    desc: 'We scale successful campaigns for maximum impact and growth.',
    color: '#8C1C2B',
    chip: 'rgba(225,29,53,0.12)',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </>
    ),
  },
]

export function CaseStudiesProcess() {
  const headerRef = useScrollReveal<HTMLDivElement>()
  const stepsRef = useScrollRevealGroup<HTMLDivElement>({ stagger: 0.08 })

  return (
    <section className="px-5 md:px-8 pb-16" style={{ background: '#FFFFFF' }}>
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

        <div ref={headerRef} className="lg:col-span-3">
          <span className="block text-[12px] font-bold uppercase tracking-[0.1em] mb-3" style={{ color: '#8C1C2B' }}>
            Our Proven Process
          </span>
          <h2
            className="font-display font-extrabold"
            style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.8rem)', lineHeight: '1.2', letterSpacing: '-0.03em', color: '#0F1E3D' }}
          >
            A Strategic Approach That Delivers <span style={{ color: '#8C1C2B' }}>Results</span>
          </h2>
        </div>

        <div ref={stepsRef} className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((s, i) => (
            <div key={s.num} className="relative text-center">
              {i > 0 && (
                <span className="hidden lg:block absolute -left-[18px] top-[26px]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8C1C2B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </span>
              )}
              <span
                className="w-14 h-14 rounded-full mx-auto mb-3 flex items-center justify-center"
                style={{ background: s.chip, color: s.color }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {s.icon}
                </svg>
              </span>
              <div className="font-display font-extrabold text-[15px] mb-1" style={{ color: '#8C1C2B' }}>{s.num}</div>
              <h3 className="font-bold text-[13.5px] mb-1.5" style={{ color: '#0F1E3D' }}>{s.title}</h3>
              <p className="text-[11.5px]" style={{ lineHeight: '1.55', color: '#4A5878' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
