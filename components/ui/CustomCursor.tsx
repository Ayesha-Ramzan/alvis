'use client'

import { useEffect, useRef } from 'react'

/**
 * Trailing-dot cursor.
 *
 * The native cursor is left alone — it stays the OS arrow, black and familiar.
 * The effect is purely additive: a short chain of maroon dots that whips along
 * behind the pointer and settles the moment it stops.
 *
 * This replaces an earlier dot-and-ring cursor that hid the native arrow and
 * swapped in a green ring with a VIEW label. Hiding the system cursor is a real
 * usability cost — text fields lose their I-beam, the resize handles lose their
 * arrows — and it only pays off if the replacement is unmistakably better.
 *
 * How the trail works: each dot chases the dot in front of it rather than the
 * pointer, so a single lerp per frame produces the whole curved tail for free.
 * The lead dot chases the pointer. Lower EASE means a longer, lazier whip.
 *
 * Sizes and opacity taper toward the tail so the chain reads as one gesture
 * with direction, not fourteen separate circles.
 *
 * Suppressed on coarse pointers (there is no pointer to trail on a touch
 * screen) and under prefers-reduced-motion.
 */

// The reference this was taken from used roughly thirty dots, which at speed
// smears into a solid comma. Nine keeps the individual dots legible as dots.
const DOT_COUNT = 9

const LEAD_SIZE = 9
const TAIL_SIZE = 3

// Ember deep — the darkest crimson in the palette, which is what reads as
// maroon against both the navy ground and the bone bands.
const TRAIL_COLOR = '#B7102A'

// Per-frame catch-up. 1 would pin every dot to the pointer; below ~0.2 the tail
// lags far enough to feel detached from the hand.
const EASE = 0.3

export function CustomCursor() {
  const dotsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dots = dotsRef.current.filter(Boolean) as HTMLDivElement[]
    if (dots.length !== DOT_COUNT) return

    // Parked off-screen so the chain does not whip in from the top-left corner
    // on the first mousemove.
    const points = Array.from({ length: DOT_COUNT }, () => ({ x: -120, y: -120 }))

    let pointerX = -120
    let pointerY = -120
    let seeded = false

    // Interactive elements swell the trail. Tracked as a target the render loop
    // eases toward, rather than a class swap, so it blends with the motion
    // already in flight instead of snapping.
    let swell = 1
    let swellTarget = 1

    let raf = 0

    const onMove = (e: MouseEvent) => {
      pointerX = e.clientX
      pointerY = e.clientY

      // Collapse the chain onto the first known position, otherwise the trail
      // draws a line across the viewport from wherever it was parked.
      if (!seeded) {
        seeded = true
        for (const p of points) {
          p.x = pointerX
          p.y = pointerY
        }
        for (const dot of dots) dot.style.opacity = '1'
      }
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const interactive = target?.closest?.(
        '[data-cursor], a, button, [role="button"], input, textarea, select',
      )
      swellTarget = interactive ? 1.75 : 1
    }

    const onLeaveWindow = () => {
      seeded = false
      for (const dot of dots) dot.style.opacity = '0'
    }

    const render = () => {
      swell += (swellTarget - swell) * 0.12

      // Each dot chases the one ahead of it; the lead chases the pointer.
      let leadX = pointerX
      let leadY = pointerY

      for (let i = 0; i < DOT_COUNT; i++) {
        const p = points[i]
        p.x += (leadX - p.x) * EASE
        p.y += (leadY - p.y) * EASE
        leadX = p.x
        leadY = p.y

        const t = i / (DOT_COUNT - 1)
        const size = LEAD_SIZE + (TAIL_SIZE - LEAD_SIZE) * t
        const scaled = size * swell

        // translate3d keeps the whole trail on the compositor.
        dots[i].style.transform =
          `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
        dots[i].style.width = `${scaled}px`
        dots[i].style.height = `${scaled}px`
      }

      raf = requestAnimationFrame(render)
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeaveWindow)
    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeaveWindow)
    }
  }, [])

  return (
    <div aria-hidden="true">
      {Array.from({ length: DOT_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            dotsRef.current[i] = el
          }}
          className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full"
          style={{
            width: LEAD_SIZE,
            height: LEAD_SIZE,
            background: TRAIL_COLOR,
            // Front of the chain is solid, tail fades out.
            opacity: 0,
            // Kept out of the opacity fade so the seed-in still animates.
            filter: `opacity(${1 - (i / (DOT_COUNT - 1)) * 0.72})`,
            transform: 'translate3d(-120px, -120px, 0) translate(-50%, -50%)',
            transition: 'opacity 0.25s ease',
            willChange: 'transform, width, height',
          }}
        />
      ))}
    </div>
  )
}
