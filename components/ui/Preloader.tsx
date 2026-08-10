'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion'

/**
 * Entry curtain.
 *
 * Counts to 100 over an obsidian field, then splits and lifts off the top to
 * hand over to the hero. The exit is a curtain rather than a fade because the
 * hero underneath is a full-bleed image — fading a solid panel over a
 * photograph just looks like the page is loading badly, whereas a wipe reads
 * as a reveal.
 *
 * Shown once per session via `sessionStorage`. Clear `alvis_preloader_shown`
 * in DevTools to replay it.
 *
 * Skipped entirely under `prefers-reduced-motion`: a 2.5-second animated
 * overlay between the visitor and the content is precisely the kind of
 * unsolicited motion that setting opts out of, and it holds back the LCP
 * element for no benefit.
 */

const ROTATING_WORDS = ['Strategy.', 'Creative.', 'Growth.']
const COUNTER_DURATION = 2200
const WORD_CYCLE_DURATION = Math.round(COUNTER_DURATION / ROTATING_WORDS.length)

function LoadingOverlay({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const startTimeRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const animate = (ts: number) => {
      if (!startTimeRef.current) startTimeRef.current = ts
      const progress = Math.min((ts - startTimeRef.current) / COUNTER_DURATION, 1)
      setCount(Math.floor(progress * 100))

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setTimeout(onComplete, 260)
      }
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      startTimeRef.current = null
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [onComplete])

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length)
    }, WORD_CYCLE_DURATION)
    return () => clearInterval(id)
  }, [])

  return (
    <m.div
      key="preloader"
      className="fixed inset-0 z-[9999] flex flex-col overflow-hidden"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      style={{ background: '#070B18' }}
    >
      {/* Ember bloom, top right */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px]"
        style={{
          background: 'radial-gradient(circle, rgba(140,28,43,0.26) 0%, transparent 66%)',
          filter: 'blur(70px)',
        }}
      />
      {/* Ember leak, bottom left — the same seam motif the sections use */}
      <div className="ember-leak-l bottom-0 h-[30%] opacity-50" />

      <m.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        className="absolute left-8 top-8 md:left-12 md:top-12"
      >
        <img
          src="/images/alvis-mark.png"
          alt=""
          aria-hidden="true"
          className="mb-3 h-9 w-auto"
          decoding="async"
        />
        <span
          className="block font-display text-[14px] font-bold uppercase tracking-[0.24em]"
          style={{ color: '#F4F1EC' }}
        >
          Alvis
        </span>
        <span
          className="mt-1 block font-mono text-[9px] uppercase tracking-[0.36em]"
          style={{ color: '#5D6884' }}
        >
          Marketing Agency
        </span>
      </m.div>

      <div className="flex flex-1 select-none items-center justify-center px-6">
        <AnimatePresence mode="wait">
          <m.span
            key={currentWordIndex}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -26 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold uppercase"
            style={{
              fontSize: 'clamp(2.75rem, 10vw, 7rem)',
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: '#F4F1EC',
            }}
          >
            {ROTATING_WORDS[currentWordIndex]}
          </m.span>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 right-8 select-none md:bottom-14 md:right-12">
        <m.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="font-display font-extrabold tabular-nums"
          style={{
            fontSize: 'clamp(4.5rem, 13vw, 9rem)',
            letterSpacing: '-0.06em',
            lineHeight: 1,
            color: 'rgba(244,241,236,0.9)',
          }}
        >
          {String(count).padStart(3, '0')}
        </m.span>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-[2px]"
        style={{ background: 'rgba(244,241,236,0.07)' }}
      >
        <m.div
          className="h-full"
          style={{
            transformOrigin: 'left',
            background: '#8C1C2B',
            boxShadow: '0 0 16px rgba(140,28,43,0.75)',
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: count / 100 }}
          transition={{ duration: 0.08, ease: 'linear' }}
        />
      </div>
    </m.div>
  )
}

export function Preloader() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!sessionStorage.getItem('alvis_preloader_shown')) {
      setShow(true)
      // Hold the page still while the curtain is up, otherwise a stray scroll
      // lands the visitor mid-page the moment it lifts.
      document.documentElement.style.overflow = 'hidden'
    }
  }, [])

  const handleComplete = useCallback(() => {
    sessionStorage.setItem('alvis_preloader_shown', '1')
    document.documentElement.style.overflow = ''
    setShow(false)
  }, [])

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {show && <LoadingOverlay key="preloader" onComplete={handleComplete} />}
      </AnimatePresence>
    </LazyMotion>
  )
}
