'use client'

import { useEffect, useRef, createElement, type ElementType } from 'react'

interface SplitRevealProps {
  /** Each entry is one visual line. Lines are masked and revealed in sequence. */
  lines: React.ReactNode[]
  as?: ElementType
  className?: string
  lineClassName?: string
  /** Seconds before the first line moves. */
  delay?: number
  /** Seconds between consecutive lines. */
  stagger?: number
  /** `mount` fires immediately (hero); `scroll` waits for the element to enter view. */
  trigger?: 'mount' | 'scroll'
}

/**
 * The house headline reveal: each line slides up from inside its own clipped
 * box. A mask reads as deliberate craft; a plain opacity fade reads as the
 * framework default, which is exactly the "generic template" feel we are
 * getting away from.
 *
 * The critical detail is that the text is rendered **visible by default** and
 * only hidden once JavaScript has confirmed it is going to animate. Doing it
 * the other way round — markup starts at `opacity: 0`, script reveals it — is
 * what left cards permanently invisible in the previous build when the
 * animation never fired. Here, if this component fails to run for any reason,
 * the worst case is text that simply does not animate.
 */
export function SplitReveal({
  lines,
  as = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.08,
  trigger = 'scroll',
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal-line]'))
    if (!targets.length) return

    let cancelled = false
    let observer: IntersectionObserver | undefined

    // Hide only now that we know we can animate.
    targets.forEach((t) => {
      t.style.transform = 'translate3d(0, 110%, 0)'
      t.style.opacity = '0'
    })

    const play = () => {
      import('gsap').then(({ gsap }) => {
        if (cancelled) return
        gsap.to(targets, {
          y: 0,
          opacity: 1,
          duration: 1.05,
          delay,
          stagger,
          ease: 'expo.out',
          // Clear the inline styles afterwards so nothing is left pinned and
          // responsive reflow behaves normally.
          clearProps: 'transform,opacity',
        })
      })
    }

    if (trigger === 'mount') {
      play()
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          observer?.disconnect()
          play()
        },
        { rootMargin: '0px 0px -15% 0px' },
      )
      observer.observe(el)
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      targets.forEach((t) => {
        t.style.transform = ''
        t.style.opacity = ''
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return createElement(
    as,
    { ref, className },
    lines.map((line, i) => (
      <span key={i} className={`mask-line ${lineClassName}`}>
        <span data-reveal-line>{line}</span>
      </span>
    )),
  )
}
