import localFont from 'next/font/local'

/**
 * Fonts are self-hosted from `public/fonts/` rather than pulled through
 * `next/font/google`.
 *
 * Two reasons, in order of importance:
 *
 *  1. Performance. A self-hosted woff2 is served from our own origin on a
 *     connection the browser has already opened, so it lands in the first
 *     round trip instead of after a DNS lookup and TLS handshake against
 *     fonts.gstatic.com. On a cinematic hero where the headline *is* the page,
 *     that is the difference between the type painting immediately and a
 *     visible fallback flash.
 *  2. Builds no longer depend on Google being reachable. `next/font/google`
 *     fetches at build time, so an unreachable or slow fonts.googleapis.com
 *     failed the whole build.
 *
 * Plus Jakarta Sans and Inter are variable fonts — one file covers the entire
 * weight range, which is why there is a single woff2 each rather than one per
 * weight. Only the latin subset is included; the cyrillic, greek and
 * vietnamese subsets Google serves are unused by this site.
 *
 * To refresh these, re-download the latin `@font-face` woff2 from the Google
 * Fonts CSS API and drop it in `public/fonts/` under the same name.
 */

export const jakartaSans = localFont({
  src: [
    {
      path: '../public/fonts/PlusJakartaSans-400-800.woff2',
      weight: '400 800',
      style: 'normal',
    },
  ],
  variable: '--font-display',
  display: 'swap',
  // Metric-matched fallbacks keep the layout from shifting when the real face
  // swaps in. Without these the hero headline visibly jumps on first paint.
  fallback: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const inter = localFont({
  src: [
    {
      path: '../public/fonts/Inter-400-600.woff2',
      weight: '400 600',
      style: 'normal',
    },
  ],
  variable: '--font-body',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

export const dmMono = localFont({
  src: [
    { path: '../public/fonts/DMMono-400.woff2', weight: '400', style: 'normal' },
    { path: '../public/fonts/DMMono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
})
