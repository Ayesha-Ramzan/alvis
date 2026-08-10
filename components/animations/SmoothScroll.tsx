'use client'

import { useEffect, useRef, useState } from 'react'
import { ReactLenis, type LenisRef } from 'lenis/react'
import { usePathname } from 'next/navigation'

/**
 * Lenis smooth scroll, wired to GSAP.
 *
 * Two things have to be true or scroll-linked animation jitters:
 *
 *   1. Lenis must be driven by GSAP's ticker rather than its own rAF loop.
 *      Two independent loops tick at slightly different times, so the scroll
 *      position ScrollTrigger reads is always a frame behind the position
 *      Lenis has actually rendered — which shows up as scrubbed elements
 *      shimmering against the page.
 *   2. ScrollTrigger must be told to update on every Lenis scroll event.
 *      It listens to the native scroll event, and Lenis suppresses that.
 *
 * `autoRaf={false}` turns Lenis' own loop off so the GSAP ticker is the single
 * clock for the entire site.
 *
 * Under `prefers-reduced-motion` Lenis is never mounted at all. Smoothed
 * scrolling is a vestibular trigger, and hijacking the scrollbar is exactly
 * the class of motion that setting exists to opt out of.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)
  const pathname = usePathname()

  // Server-render and first paint stay on native scroll; Lenis is opted into
  // on the client only once we know the user has not asked for reduced motion.
  const [smooth, setSmooth] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setSmooth(!query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!smooth) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    // GSAP is only pulled in on the client, and only once smooth scroll is
    // actually going to run.
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)

        const tick = (time: number) => {
          // GSAP's ticker reports seconds; Lenis expects milliseconds.
          lenisRef.current?.lenis?.raf(time * 1000)
        }

        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        const lenis = lenisRef.current?.lenis
        lenis?.on('scroll', ScrollTrigger.update)

        // Images and fonts landing after hydration change section heights, so
        // every trigger's start/end has to be recomputed once things settle.
        const refresh = () => ScrollTrigger.refresh()
        window.addEventListener('load', refresh)

        cleanup = () => {
          gsap.ticker.remove(tick)
          lenis?.off('scroll', ScrollTrigger.update)
          window.removeEventListener('load', refresh)
        }
      },
    )

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [smooth])

  // A client-side route change leaves Lenis holding the previous page's scroll
  // position, so the new page opens part-way down.
  useEffect(() => {
    lenisRef.current?.lenis?.scrollTo(0, { immediate: true })
  }, [pathname])

  if (!smooth) return <>{children}</>

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        // Long enough to feel weighted, short enough that a flick still lands
        // where the user expects.
        lerp: 0.1,
        duration: 1.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        autoRaf: false,
      }}
    >
      {children}
    </ReactLenis>
  )
}
