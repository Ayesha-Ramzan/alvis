'use client'

import { useEffect, useRef } from 'react'

interface MagneticOptions {
  /** Fraction of the cursor offset the element travels. 0.3 is a nudge, 0.6 is playful. */
  strength?: number
  /** How far outside the element's own box the pull starts, in px. */
  padding?: number
  /** Inner element (icon, label) that travels further than its parent, for depth. */
  childStrength?: number
}

/**
 * Magnetic hover: the element leans toward the cursor and springs back.
 *
 * The listener is on `window`, not the element, because the pull has to begin
 * *before* the cursor arrives — an element that only reacts once the pointer is
 * already inside it reads as a hover state, not as attraction.
 *
 * Movement is written through `gsap.quickTo`, which reuses one tween instance
 * per property instead of allocating a new one per mousemove. That is the
 * difference between this holding 60fps and garbage-collecting through it.
 */
export function useMagnetic<T extends HTMLElement>({
  strength = 0.35,
  padding = 70,
  // Was 0.6, which sent the arrow travelling far enough to leave its own
  // button and read as a glitch rather than as depth. The differential over
  // the parent is what creates the parallax, and a small one is plenty.
  childStrength = 0.44,
}: MagneticOptions = {}) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Coarse pointers have no hover, so this would only ever fire on tap.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let cancelled = false
    let cleanup: (() => void) | undefined

    import('gsap').then(({ gsap }) => {
      if (cancelled || !ref.current) return
      const node = ref.current
      const child = node.querySelector<HTMLElement>('[data-magnetic-child]')

      const xTo = gsap.quickTo(node, 'x', { duration: 0.5, ease: 'power3.out' })
      const yTo = gsap.quickTo(node, 'y', { duration: 0.5, ease: 'power3.out' })
      // The child is deliberately slower than the parent. It trails rather than
      // races, which is what makes the offset read as depth instead of as the
      // icon coming loose.
      const cxTo = child && gsap.quickTo(child, 'x', { duration: 0.9, ease: 'power3.out' })
      const cyTo = child && gsap.quickTo(child, 'y', { duration: 0.9, ease: 'power3.out' })

      const onMove = (e: MouseEvent) => {
        const rect = node.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        const dx = e.clientX - cx
        const dy = e.clientY - cy

        const inside =
          Math.abs(dx) < rect.width / 2 + padding &&
          Math.abs(dy) < rect.height / 2 + padding

        if (inside) {
          xTo(dx * strength)
          yTo(dy * strength)
          // Hard-capped so the child physically cannot leave its parent, no
          // matter how far outside the box the pointer is when the pull starts.
          // Without this the arrow slid out of its circle and off the button.
          const capX = rect.width / 4
          const capY = rect.height / 4
          const clamp = (v: number, cap: number) => Math.max(-cap, Math.min(cap, v))
          cxTo?.(clamp(dx * (childStrength - strength), capX))
          cyTo?.(clamp(dy * (childStrength - strength), capY))
        } else {
          xTo(0)
          yTo(0)
          cxTo?.(0)
          cyTo?.(0)
        }
      }

      window.addEventListener('mousemove', onMove, { passive: true })
      cleanup = () => {
        window.removeEventListener('mousemove', onMove)
        gsap.killTweensOf(node)
        if (child) gsap.killTweensOf(child)
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [strength, padding, childStrength])

  return ref
}
