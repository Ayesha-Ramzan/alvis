'use client'

import { useScrollReveal } from '@/components/animations/useScrollReveal'
import { mapsUrl, addressLine, address } from '@/lib/site'

export function ContactMap() {
  const mapRef = useScrollReveal<HTMLDivElement>()

  return (
    <section className="px-5 md:px-8 pb-16" style={{ background: '#070B18' }}>
      <div
        ref={mapRef}
        className="max-w-[1280px] mx-auto rounded-3xl overflow-hidden relative group"
        style={{ border: '1px solid #1E2942' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {/* The map artwork is a light-ground illustration. Inverting the
            lightness and re-tinting it toward the ember keeps it legible on the
            dark page without needing a second asset. */}
        <img
          src="/images/contact/map.png"
          alt="World map showing Alvis serves clients globally"
          loading="lazy"
          decoding="async"
          className="block h-auto w-full"
          style={{ filter: 'invert(1) hue-rotate(180deg) saturate(0.55) brightness(0.82) contrast(1.05)' }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(7,11,24,0.35), rgba(7,11,24,0.6))' }}
          aria-hidden="true"
        />

        {/* Address card + directions link — the map is a static image, so this is
            the only way a visitor can actually navigate to the office. */}
        <div className="absolute left-5 bottom-5 md:left-8 md:bottom-8 max-w-[280px]">
          <div
            className="rounded-2xl p-5 backdrop-blur"
            style={{ background: 'rgba(12,18,35,0.9)', border: '1px solid #1E2942', boxShadow: '0 18px 40px -18px rgba(0,0,0,0.7)' }}
          >
            <div className="flex items-start gap-3 mb-3">
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8C1C2B"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                className="mt-[2px] shrink-0"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="text-[13px] font-bold" style={{ lineHeight: '1.5', color: '#F4F1EC' }}>
                <span className="block">{addressLine}</span>
                <span className="block font-normal" style={{ color: '#9AA5BD' }}>{address.country}</span>
              </span>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.06em] uppercase transition-colors hover:text-[#6B1220]"
              style={{ color: '#8C1C2B' }}
            >
              Get Directions
              <svg
                width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
