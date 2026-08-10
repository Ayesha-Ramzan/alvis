'use client'

import Link from 'next/link'
import { useNewsletterSubscribe } from '@/components/hooks/useNewsletterSubscribe'
import {
  contactEmail, contactPhone, contactPhoneHref, addressLine, address, mapsUrl, socialLinks,
} from '@/lib/site'
import { services } from '@/data/services'

const quickLinks = [
  { label: 'Home',         href: '/' },
  { label: 'About',        href: '/about' },
  { label: 'Services',     href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog',         href: '/blog' },
  { label: 'Contact',      href: '/contact' },
]

/*
 * Derived from `data/services.ts` rather than hardcoded. The previous duplicate
 * list drifted out of sync with the real offering and had to be corrected by hand.
 */
const serviceLinks = services.map(s => s.title)

const socials = [
  { label: 'Facebook',  path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z', href: socialLinks.facebook },
  { label: 'Instagram', path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM17.8 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z', href: socialLinks.instagram },
  { label: 'LinkedIn',  path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z', href: socialLinks.linkedin },
]

const contact = [
  {
    lines: [contactEmail],
    href: `mailto:${contactEmail}`,
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 6-10 7L2 6" />
      </>
    ),
  },
  {
    lines: [contactPhone],
    href: `tel:${contactPhoneHref}`,
    icon: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </>
    ),
  },
  {
    lines: [addressLine, address.country],
    href: mapsUrl,
    external: true,
    icon: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
]

/**
 * Footer newsletter form.
 *
 * This previously rendered a bare `<form>` with no submit handler, so the button
 * fired a native GET, reloaded the page and discarded the address — on every page
 * of the site. It now posts to the same endpoint as the blog signup.
 */
function NewsletterForm() {
  const { email, setEmail, state, error, subscribe } = useNewsletterSubscribe('footer')

  if (state === 'done') {
    return (
      <p className="text-[13px] font-bold" style={{ color: '#FF6B7A' }} role="status">
        You&apos;re subscribed. Watch your inbox.
      </p>
    )
  }

  return (
    <form className="relative" onSubmit={subscribe} noValidate>
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="w-full rounded-full pl-5 pr-14 py-3 text-[13px] outline-none transition-colors focus:ring-2 focus:ring-[#E11D35]/40"
        style={{ background: '#121A2E', border: '1px solid #1E2942', color: '#F4F1EC' }}
      />
      <button
        type="submit"
        aria-label="Subscribe"
        disabled={state === 'sending'}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-opacity disabled:opacity-60"
        style={{ background: '#E11D35' }}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff">
          <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
        </svg>
      </button>
      {state === 'error' && (
        <p className="mt-2 text-[12px]" style={{ color: '#FF6B7A' }} role="alert">{error}</p>
      )}
    </form>
  )
}

function LogoMark() {
  return (
    <img
      src="/images/alvis-lockup-light.png"
      alt="Alvis Marketing Agency"
      className="h-10 w-auto"
      loading="lazy"
      decoding="async"
    />
  )
}

export function Footer() {
  return (
    <footer
      className="relative overflow-hidden px-5 pb-8 pt-20 md:px-8"
      style={{ background: '#070B18', borderTop: '1px solid #1E2942' }}
    >
      <div className="ember-leak-l top-0 h-[30%] opacity-30" aria-hidden="true" />
      <div className="relative">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10">

          {/* Brand */}
          <div>
            <LogoMark />
            <p className="mt-5 mb-5 text-[13px]" style={{ lineHeight: '1.6', color: '#9AA5BD' }}>
              We help brands grow with creative strategies, smart marketing and measurable results.
            </p>
            <div className="flex items-center gap-4">
              {socials.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 hover:border-[#E11D35] hover:text-[#E11D35]"
                  style={{ border: '1px solid #1E2942', color: '#9AA5BD' }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8 lg:border-l" style={{ borderColor: '#1E2942' }}>
            <h4 className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: '#E11D35' }}>Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="link-underline text-[13px] transition-colors hover:text-[#F4F1EC]" style={{ color: '#9AA5BD' }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:pl-8 lg:border-l" style={{ borderColor: '#1E2942' }}>
            <h4 className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: '#E11D35' }}>Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map(s => (
                <li key={s}>
                  <Link href="/services" className="link-underline text-[13px] transition-colors hover:text-[#F4F1EC]" style={{ color: '#9AA5BD' }}>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:pl-8 lg:border-l" style={{ borderColor: '#1E2942' }}>
            <h4 className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: '#E11D35' }}>Contact Us</h4>
            <ul className="space-y-4">
              {contact.map(c => (
                <li key={c.lines[0]} className="flex items-start gap-3">
                  <svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E11D35"
                    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
                    className="mt-[2px] shrink-0"
                  >
                    {c.icon}
                  </svg>
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="text-[13px] transition-colors hover:text-[#F4F1EC]"
                    style={{ lineHeight: '1.5', color: '#9AA5BD' }}
                  >
                    {c.lines.map(line => <span key={line} className="block">{line}</span>)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:pl-8 lg:border-l" style={{ borderColor: '#1E2942' }}>
            <h4 className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: '#E11D35' }}>Newsletter</h4>
            <p className="text-[13px] mb-5" style={{ lineHeight: '1.6', color: '#9AA5BD' }}>
              Subscribe to get the latest updates and marketing tips.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid #1E2942' }}
        >
          <p className="font-mono text-[11px] tracking-[0.06em]" style={{ color: '#5D6884' }}>
            © {new Date().getFullYear()} ALVIS Marketing Agency. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="link-underline font-mono text-[11px] tracking-[0.06em] transition-colors hover:text-[#F4F1EC]" style={{ color: '#5D6884' }}>
              Privacy Policy
            </Link>
            <Link href="/terms" className="link-underline font-mono text-[11px] tracking-[0.06em] transition-colors hover:text-[#F4F1EC]" style={{ color: '#5D6884' }}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
      </div>
    </footer>
  )
}
