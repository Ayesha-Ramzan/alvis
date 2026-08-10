'use client'

import { useEffect, useRef } from 'react'

interface ParallaxOptions {
  /**
   * Travel across the whole scroll range, in px. Negative moves the element
   * up as the page scrolls down (it appears to lag behind — the usual choice
   * for background plates).
   */
  distance?: number
  /** Extra scale applied while in view, for background layers that must never show an edge. */
  scale?: number
}

/**
 * ScrollTrigger-scrubbed parallax.
 *
 * Scrubbed effects are the one place ScrollTrigger is used in this codebase.
 * That is safe here in a way it was not for card entrances: the element is
 * fully visible before, during and after the tween — the scrub only modulates
 * a transform. Nothing can leave content stranded invisible.
 */
export function useParallax<T extends HTMLElement>({
  distance = -120,
  scale,
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !ref.current) return
        gsap.registerPlugin(ScrollTrigger)

        const tween = gsap.to(ref.current, {
          y: distance,
          ...(scale ? { scale } : {}),
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })

        cleanup = () => {
          tween.scrollTrigger?.kill()
          tween.kill()
        }
      },
    )

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [distance, scale])

  return ref
}
