'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Count-up on scroll into view.
 *
 * Runs on IntersectionObserver rather than ScrollTrigger, for the same reason
 * `useScrollReveal` does: a number that is only correct once an async-loaded
 * animation plugin registers and fires is a number that reads "0" forever if
 * anything in that chain hiccups. IntersectionObserver is native and has no
 * load-order dependency.
 *
 * Two further guarantees:
 *  - An element already on screen at mount counts immediately instead of
 *    waiting for an intersection change that will never come.
 *  - GSAP is used only to ease the tween. If the dynamic import fails, the
 *    value is snapped to the target rather than left at zero — the figure
 *    matters, the animation does not.
 */
export function useCounterAnimation(target: number, duration = 2) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target)
      return
    }

    const el = ref.current
    if (!el) {
      setCount(target)
      return
    }

    let cancelled = false
    let tween: { kill: () => void } | undefined

    const run = () => {
      if (triggered.current) return
      triggered.current = true

      import('gsap')
        .then(({ gsap }) => {
          if (cancelled) return
          const obj = { val: 0 }
          tween = gsap.to(obj, {
            val: target,
            duration,
            ease: 'power2.out',
            onUpdate: () => setCount(Math.round(obj.val)),
            onComplete: () => setCount(target),
          })
        })
        .catch(() => {
          if (!cancelled) setCount(target)
        })
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      run()
      return () => {
        cancelled = true
        tween?.kill()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        run()
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      tween?.kill()
    }
  }, [target, duration])

  return { count, ref }
}
