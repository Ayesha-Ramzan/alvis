'use client'

import { useCounterAnimation } from '@/components/animations/useCounterAnimation'
import { SplitReveal } from '@/components/animations/SplitReveal'
import { companyStats } from '@/lib/site'

/**
 * The numbers band.
 *
 * Oversized ember numerals on the deep ground, separated by hairlines rather
 * than boxed into cards — the figures are the design. An ember bloom sits
 * behind them so the band glows rather than sitting flat.
 *
 * All values come from `companyStats` in `lib/site.ts`. They are deliberately
 * not written inline here: the site previously carried three stat blocks that
 * disagreed with each other, including two on the same screen.
 */

interface Stat {
  value: number
  suffix: string
  label: string
  detail: string
}

/** `"120+"` → `{ value: 120, suffix: '+' }` so the numeral can animate and the unit cannot. */
function parseStat(raw: string): { value: number; suffix: string } {
  const match = raw.match(/^(\d+)(.*)$/)
  if (!match) return { value: 0, suffix: raw }
  return { value: Number(match[1]), suffix: match[2] }
}

const STATS: Stat[] = [
  { ...parseStat(companyStats.projectsCompleted), label: 'Projects Delivered', detail: 'Across nine service lines' },
  { ...parseStat(companyStats.happyClients),      label: 'Clients Served',     detail: 'Retail, SaaS, hospitality, finance' },
  { ...parseStat(companyStats.averageRoi),        label: 'Average Client ROI',  detail: 'Measured over the engagement' },
  { ...parseStat(companyStats.yearsExperience),   label: 'Years In Market',     detail: 'Through three platform eras' },
]

function StatFigure({ stat }: { stat: Stat }) {
  const { count, ref } = useCounterAnimation(stat.value, 1.9)

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="relative px-0 py-8 md:px-8 md:py-0"
    >
      <p
        className="font-display font-extrabold leading-none tabular-nums"
        style={{
          fontSize: 'clamp(2.75rem, 6vw, 4.75rem)',
          letterSpacing: '-0.05em',
          color: '#E11D35',
        }}
      >
        {count}
        <span style={{ color: '#FF6B7A' }}>{stat.suffix}</span>
      </p>
      <p
        className="mt-4 font-display text-[13px] font-bold uppercase tracking-[0.14em]"
        style={{ color: '#F4F1EC' }}
      >
        {stat.label}
      </p>
      <p className="mt-2 text-[13px] leading-snug" style={{ color: '#5D6884' }}>
        {stat.detail}
      </p>
    </div>
  )
}

export function StatsCounter() {
  return (
    <section id="numbers" className="relative overflow-hidden py-24 md:py-32" style={{ background: '#070B18' }}>
      <div
        className="ember-bloom left-1/2 top-1/2 h-[460px] w-[760px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="mb-16 max-w-2xl">
          <span
            className="mb-5 block font-mono text-[10px] font-bold uppercase tracking-[0.24em]"
            style={{ color: '#E11D35' }}
          >
            By The Numbers
          </span>
          <SplitReveal
            as="h2"
            className="font-display text-display-lg font-extrabold uppercase"
            lines={[
              <span key="a" style={{ color: '#F4F1EC' }}>Why businesses</span>,
              <span key="b" style={{ color: '#F4F1EC' }}>
                choose <span style={{ color: '#E11D35' }}>Alvis</span>
              </span>,
            ]}
          />
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{ borderTop: '1px solid #1E2942' }}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                borderBottom: '1px solid #1E2942',
                // Vertical rules between columns only where a column actually
                // sits beside another one.
                borderLeft: i > 0 ? '1px solid #1E2942' : undefined,
              }}
              className={i > 0 ? 'lg:border-l' : ''}
            >
              <StatFigure stat={stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
