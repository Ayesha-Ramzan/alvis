import { Badge } from '@/components/ui/Badge'
import { Container } from '@/components/ui/Container'
import type { CaseStudy } from '@/data/caseStudies'

interface Props { study: CaseStudy }

export function CaseStudyHero({ study }: Props) {
  return (
    <section className="min-h-[80vh] relative flex flex-col justify-end pt-36 pb-20 overflow-hidden">
      {/* Cover image behind a navy wash so the headline stays legible */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,#0C1223 0%,#0C1223 60%,#121A2E 100%)' }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={study.coverImage}
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.14] blur-[2px]"
      />

      {/* Dark overlay gradient */}
      {/* The cover art is a dense infographic, so it can only ever be texture
          here — at readable opacity it competes with the headline sitting on
          top of it. Blurred, dimmed and scrimmed, it reads as brand colour. */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(7,11,24,0.96) 0%, rgba(7,11,24,0.82) 45%, rgba(7,11,24,0.6) 100%)' }} />

      <Container className="relative z-10 hero-anim">
        <Badge className="mb-4 bg-white/10 text-white border border-white/20">
          {study.category}
        </Badge>

        <h1 className="text-display-xl font-display font-bold text-white max-w-3xl mb-6">
          {study.title}
        </h1>
        <p className="text-body-lg text-white/70 max-w-2xl mb-10">{study.summary}</p>

        {/* Results bar */}
        <div className="flex gap-8 flex-wrap">
          {study.results.map((r) => (
            <div key={r.metric}>
              <span className="text-display-lg font-display font-bold text-accent block">
                {r.value}
              </span>
              <p className="text-body-sm text-white/60">{r.metric}</p>
            </div>
          ))}
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap gap-6 mt-10 pt-10 border-t border-white/20 text-body-sm text-white/50">
          <span>
            Client: <strong className="text-white font-semibold">{study.client}</strong>
          </span>
          <span>Tags: {study.tags.join(', ')}</span>
        </div>
      </Container>
    </section>
  )
}
