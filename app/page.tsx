import type { Metadata } from 'next'
import { HeroCinematic }    from '@/components/sections/home/HeroCinematic'
import { ServicesTicker }   from '@/components/sections/home/ServicesTicker'
import { ServicesShowcase } from '@/components/sections/home/ServicesShowcase'
import { Manifesto }        from '@/components/sections/home/Manifesto'
import { ProcessTimeline }  from '@/components/sections/home/ProcessTimeline'
import { PortfolioPreview } from '@/components/sections/home/PortfolioPreview'
import { Testimonials }     from '@/components/sections/home/Testimonials'
import { StatsCounter }     from '@/components/sections/home/StatsCounter'
import { HomeCTA }          from '@/components/sections/home/HomeCTA'
import { siteUrl }          from '@/lib/site'

export const metadata: Metadata = {
  title: 'Alvis | High-Performance Marketing Agency',
  description:
    'Data-driven strategies. Creative content. Real results that scale your business with mathematical precision and creative flair.',
  alternates: { canonical: siteUrl },
  openGraph: {
    title: 'Alvis | High-Performance Marketing Agency',
    description: 'Data-driven strategies and creative content for real business growth.',
    url: siteUrl,
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Alvis Marketing Agency' }],
    type: 'website',
  },
}

export default function HomePage() {
  return (
    <>
      {/* Dark → ember → dark → bone → dark → dark → bone → dark → dark.
          The bone bands are load-bearing: an unbroken dark slab is exhausting
          to scroll and reads cheap, however good the palette is. */}
      <HeroCinematic />
      <ServicesTicker />
      <ServicesShowcase />
      <Manifesto />
      <ProcessTimeline />
      <PortfolioPreview />
      <Testimonials />
      <StatsCounter />
      <HomeCTA />
    </>
  )
}
