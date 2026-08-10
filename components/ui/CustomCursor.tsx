'use client'

import { useEffect, useRef } from 'react'

/**
 * Dot-and-ring cursor.
 *
 * Three things make it feel like a real product rather than a demo:
 *
 *  - The dot tracks instantly and the ring lags. That gap is the whole effect;
 *    with both at the same speed it just looks like a second cursor.
 *  - States are read from a `data-cursor` attribute via **event delegation** on
 *    the document, so links rendered after mount — anything inside a slider,
 *    an accordion, a route change — get the treatment too. The previous
 *    implementation bound listeners to whatever `a, button` existed at mount
 *    and silently missed everything after that, while never unbinding them.
 *  - `mix-blend-mode: difference` means one cursor colour works on the navy
 *    ground, on a bone band, and on top of a photograph.
 *
 * Suppressed entirely on coarse pointers — hiding the native cursor on a touch
 * device leaves a phantom element and no cursor at all.
 */

type CursorState = 'default' | 'link' | 'view' | 'drag'

const LABELS: Record<CursorState, string> = {
  default: '',
  link: '',
  view: 'VIEW',
  drag: 'DRAG',
}

const RING_SCALE: Record<CursorState, number> = {
  default: 1,
  link: 1.9,
  view: 3.4,
  drag: 3.4,
}

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ring = ringRef.current
    const dot = dotRef.current
    const label = labelRef.current
    if (!ring || !dot || !label) return

    document.body.classList.add('has-custom-cursor')

    let cancelled = false
    let cleanup: (() => void) | undefined

    import('gsap').then(({ gsap }) => {
      if (cancelled) return

      gsap.set([ring, dot], { xPercent: -50, yPercent: -50, opacity: 0 })

      // quickTo reuses a single tween per property rather than allocating one
      // per mousemove, which is what keeps this at 60fps.
      const ringX = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' })
      const ringY = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' })
      const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' })
      const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' })

      let visible = false
      let state: CursorState = 'default'

      const onMove = (e: MouseEvent) => {
        if (!visible) {
          visible = true
          gsap.to([ring, dot], { opacity: 1, duration: 0.3 })
        }
        ringX(e.clientX)
        ringY(e.clientY)
        dotX(e.clientX)
        dotY(e.clientY)
      }

      const setState = (next: CursorState) => {
        if (next === state) return
        state = next

        gsap.to(ring, {
          scale: RING_SCALE[next],
          borderColor:
            next === 'default'
              ? 'var(--color-accent)'
              : 'rgba(244, 241, 236, 0.9)',
          backgroundColor:
            next === 'view' || next === 'drag'
              ? 'rgba(225, 29, 53, 0.9)'
              : 'rgba(225, 29, 53, 0)',
          duration: 0.32,
          ease: 'expo.out',
        })
        gsap.to(dot, { scale: next === 'default' ? 1 : 0, duration: 0.24 })

        label.textContent = LABELS[next]
        gsap.to(label, { opacity: LABELS[next] ? 1 : 0, duration: 0.22 })
      }

      // Delegated: resolve the state from whatever is under the pointer right
      // now, so late-rendered elements need no registration.
      const onOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null
        const flagged = target?.closest?.('[data-cursor]') as HTMLElement | null
        if (flagged) {
          const value = flagged.dataset.cursor as CursorState
          setState(value in RING_SCALE ? value : 'link')
          return
        }
        setState(
          target?.closest?.('a, button, [role="button"], input, textarea, select')
            ? 'link'
            : 'default',
        )
      }

      const onLeaveWindow = () => {
        visible = false
        gsap.to([ring, dot], { opacity: 0, duration: 0.2 })
      }

      document.addEventListener('mousemove', onMove, { passive: true })
      document.addEventListener('mouseover', onOver, { passive: true })
      document.addEventListener('mouseleave', onLeaveWindow)

      cleanup = () => {
        document.removeEventListener('mousemove', onMove)
        document.removeEventListener('mouseover', onOver)
        document.removeEventListener('mouseleave', onLeaveWindow)
        gsap.killTweensOf([ring, dot, label])
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
      document.body.classList.remove('has-custom-cursor')
    }
  }, [])

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] flex h-9 w-9 items-center justify-center rounded-full border opacity-0 mix-blend-difference"
        style={{ borderColor: 'var(--color-accent)', willChange: 'transform' }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[7px] font-bold tracking-[0.14em] opacity-0"
          style={{ color: '#F4F1EC' }}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1.5 w-1.5 rounded-full opacity-0"
        style={{ background: 'var(--color-accent)', willChange: 'transform' }}
      />
    </>
  )
}
