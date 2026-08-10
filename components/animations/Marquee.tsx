'use client'

interface MarqueeProps {
  children: React.ReactNode
  /** Seconds for one full loop. Longer = slower. */
  duration?: number
  reverse?: boolean
  /** Fade the left and right edges out, so the loop has no visible seam. */
  fade?: boolean
  pauseOnHover?: boolean
  className?: string
}

/**
 * Seamless infinite ticker.
 *
 * The track holds two identical copies of the content and translates by -50%,
 * so the moment the first copy leaves the frame the second is exactly where it
 * started. This is a pure CSS animation rather than a JS loop: it runs on the
 * compositor, survives a busy main thread, and costs nothing.
 *
 * The duplicate is `aria-hidden` — a screen reader should hear the list once.
 */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  fade = true,
  pauseOnHover = true,
  className = '',
}: MarqueeProps) {
  return (
    <div
      className={[
        'relative overflow-hidden',
        fade ? 'marquee-mask' : '',
        pauseOnHover ? 'marquee-hover-pause' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className="marquee-track"
        style={
          {
            '--marquee-duration': `${duration}s`,
            '--marquee-direction': reverse ? 'reverse' : 'normal',
          } as React.CSSProperties
        }
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
