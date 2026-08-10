'use client'

import { useScrollReveal, useScrollRevealGroup } from '@/components/animations/useScrollReveal'

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We understand your business, goals and audience.',
    color: '#E11D35',
    chip: 'rgba(225,29,53,0.12)',
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
      </>
    ),
  },
  {
    num: '02',
    title: 'Strategize',
    desc: 'We create a customized strategy based on data and insights.',
    color: '#E11D35',
    chip: 'rgba(225,29,53,0.12)',
    icon: (
      <>
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="12" cy="18" r="3" />
        <path d="M8.6 7.6 11 15M15.4 7.6 13 15" />
      </>
    ),
  },
  {
    num: '03',
    title: 'Execute',
    desc: 'Our team implements the plan with precision and creativity.',
    color: '#E11D35',
    chip: 'rgba(225,29,53,0.12)',
    icon: <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />,
  },
  {
    num: '04',
    title: 'Grow',
    desc: 'We optimize, analyze and scale for maximum results.',
    color: '#E11D35',
    chip: 'rgba(225,29,53,0.12)',
    icon: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  },
]

export function OurProcess() {
  const headerRef = useScrollReveal<HTMLDivElement>()
  const stepsRef = useScrollRevealGroup<HTMLDivElement>({ stagger: 0.08 })

  return (
    <section className="px-5 md:px-8 pb-20" style={{ background: '#070B18' }}>
      <div className="max-w-[1280px] mx-auto rounded-3xl py-16 px-6 md:px-12 relative overflow-hidden" style={{ background: '#0C1223' }}>
        <span
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
        />

        <div ref={headerRef} className="relative text-center mb-14">
          <span className="block text-[12px] font-bold uppercase tracking-[0.1em] mb-3" style={{ color: '#E11D35' }}>
            Our Process
          </span>
          <h2 className="font-display font-extrabold text-white" style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.1rem)', letterSpacing: '-0.03em' }}>
            How <span style={{ color: '#E11D35' }}>We</span> Work
          </h2>
        </div>

        <div ref={stepsRef} className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* dashed connector on large screens */}
          <span
            className="hidden lg:block absolute left-[12%] right-[12%] top-[44px] h-px"
            style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.35) 50%, transparent 0%)', backgroundSize: '10px 1px' }}
          />

          {steps.map((s, i) => (
            <div key={s.num} className="relative text-center">
              {i > 0 && (
                <span
                  className="hidden lg:flex absolute -left-[26px] top-[32px] w-6 h-6 rounded-full items-center justify-center"
                  style={{ background: '#E11D35' }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </span>
              )}

              <span
                className="relative w-[88px] h-[88px] rounded-full bg-surface mx-auto mb-5 flex items-center justify-center"
                style={{ color: s.color, boxShadow: '0 12px 30px -12px rgba(0,0,0,0.5)' }}
              >
                <span className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: s.chip }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {s.icon}
                  </svg>
                </span>
              </span>

              <div className="font-display font-extrabold text-[22px] mb-1" style={{ color: '#E11D35' }}>{s.num}</div>
              <h3 className="font-bold text-[15px] text-white mb-2">{s.title}</h3>
              <p className="text-[12.5px] mx-auto max-w-[210px]" style={{ lineHeight: '1.6', color: 'rgba(255,255,255,0.65)' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
