'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import { MobileMenu } from './MobileMenu'
import { useMagnetic } from '@/components/animations/useMagnetic'

const navLinks = [
  { label: 'Home',         href: '/' },
  { label: 'About',        href: '/about' },
  { label: 'Services',     href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog',         href: '/blog' },
  { label: 'Contact',      href: '/contact' },
]

/**
 * Floating navbar.
 *
 * At the top of a page it is effectively invisible — no pill, no fill — so the
 * cinematic hero runs edge to edge behind it. Past 50px it condenses into a
 * blurred obsidian pill. The transition is the point: a navbar with a solid
 * bar sitting on top of a full-bleed image immediately reads as a template.
 *
 * Every route on the site now opens on a dark section, so the unscrolled state
 * is always light-on-dark and needs no per-page variant.
 */
export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const ctaRef = useMagnetic<HTMLAnchorElement>({ strength: 0.28, padding: 44 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className="fixed left-1/2 top-4 z-50 flex w-[95%] -translate-x-1/2 items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500 md:pl-7"
        style={{
          maxWidth: '1280px',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          // Unscrolled the bar sits on the photographic hero, so it stays
          // transparent and its type stays light. Scrolled, it is over paper —
          // a dark translucent pill there read as a foreign object floating on
          // a white page, so it becomes white with navy type instead.
          background: scrolled ? 'rgba(255, 255, 255, 0.82)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(160%)' : 'none',
          border: `1px solid ${scrolled ? 'rgba(15,30,61,0.10)' : 'transparent'}`,
          boxShadow: scrolled ? '0 20px 50px -24px rgba(15,30,61,0.35)' : 'none',
        }}
      >
        <Link href="/" aria-label="Alvis — Home" className="group flex shrink-0 items-center">
          {/* Horizontal lockup, not the stacked artwork — stacked, the wordmark
              collapses to ~10px in a navbar this height and turns to mush.
              The light lockup is a bone wordmark: correct over the hero photo,
              invisible once the bar turns white, hence the swap. */}
          <img
            src={scrolled ? '/images/alvis-lockup-dark.png' : '/images/alvis-lockup-light.png'}
            alt="ALVIS Marketing Agency"
            width={311}
            height={120}
            loading="eager"
            decoding="async"
            className="w-auto transition-all duration-500"
            style={{
              height: scrolled ? '30px' : '38px',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                data-cursor="link"
                className="relative font-display text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-300"
                // The bar crosses from photography to paper as the page
                // scrolls, so the type has to cross with it. Claret reads on
                // both, which is why the active state needs no variant.
                style={{ color: active ? '#8C1C2B' : scrolled ? '#33456B' : '#C6CEDF' }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = scrolled ? '#0F1E3D' : '#FFFFFF'
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = scrolled ? '#33456B' : '#C6CEDF'
                }}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                    style={{ background: '#8C1C2B', boxShadow: '0 0 8px 1px rgba(225,29,53,0.9)' }}
                  />
                )}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            ref={ctaRef}
            href="/contact"
            data-cursor="link"
            className="hidden items-center gap-2.5 rounded-full py-2.5 pl-6 pr-2.5 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-shadow duration-300 lg:flex"
            style={{
              background: 'linear-gradient(135deg, #8C1C2B, #6B1220)',
              boxShadow: '0 12px 30px -12px rgba(225,29,53,0.8)',
            }}
          >
            Get Free Consultation
            <span
              data-magnetic-child
              className="flex h-7 w-7 items-center justify-center rounded-full"
              style={{ background: 'rgba(255,255,255,0.2)' }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </Link>

          <button
            className="flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            style={{
              color: scrolled ? '#0F1E3D' : '#F4F1EC',
              border: `1px solid ${scrolled ? 'rgba(15,30,61,0.18)' : 'rgba(244,241,236,0.18)'}`,
            }}
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
        pathname={pathname}
      />
    </>
  )
}
