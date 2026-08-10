'use client'

/**
 * Film grain over the whole page.
 *
 * A flat dark ground reads as unpainted CSS no matter how good the palette is.
 * A few percent of noise is the single cheapest thing that makes it read as a
 * graded image instead — it is why the reference sites look photographic and a
 * default dark theme does not.
 *
 * The noise is an inline SVG `feTurbulence` data URI, so there is no network
 * request and nothing for the CSP to object to. It is set as a CSS variable
 * rather than inlined in the stylesheet because the `#` characters in the
 * encoded SVG have to survive PostCSS untouched.
 */
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")"

export function GrainOverlay() {
  return (
    <div
      className="grain"
      aria-hidden="true"
      style={{ '--grain-src': NOISE } as React.CSSProperties}
    />
  )
}
