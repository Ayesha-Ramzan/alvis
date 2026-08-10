'use client'

import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Container } from '@/components/ui/Container'
import { useScrollReveal } from '@/components/animations/useScrollReveal'

interface CTABannerProps {
  label: string
  heading: string
  body: string
  primaryCTA: { label: string; href: string }
  secondaryCTA?: { label: string; href: string }
}

export function CTABanner({ label, heading, body, primaryCTA, secondaryCTA }: CTABannerProps) {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  // A navy band, not paper. This is a closing call to action carrying white
  // type; the light-theme pass turned the ground white underneath that type and
  // made the whole banner disappear. It belongs to the same navy contrast
  // rhythm as the manifesto and the selected work.
  return (
    <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: '#0F1E3D' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(140,28,43,0.30) 0%, transparent 70%)',
        }}
      />
      <Container className="relative z-10 text-center">
        <SectionLabel className="mb-6 justify-center [&>span:first-child]:bg-white/30 [&>span:last-child]:text-white/50">
          {label}
        </SectionLabel>
        <h2 ref={headingRef} className="text-display-xl font-display font-bold text-white mt-4 mb-5">
          {heading}
        </h2>
        <p className="text-body-lg text-white/60 max-w-xl mx-auto mb-10">{body}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={primaryCTA.href} variant="primary" size="lg" withArrow>
            {primaryCTA.label}
          </Button>
          {secondaryCTA && (
            <Button href={secondaryCTA.href} variant="secondary" size="lg" className="border-white/20 text-white hover:border-white/60">
              {secondaryCTA.label}
            </Button>
          )}
        </div>
      </Container>
    </section>
  )
}
