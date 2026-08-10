import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // ── Core tokens (CSS-var based) ──────────────────────────────────
        // Every page reads the theme through these. Repointing the vars in
        // styles/globals.css :root reskins the whole site in one move — which
        // is exactly how the Obsidian & Ember migration was done.
        bg:            'var(--color-bg)',
        'bg-raised':   'var(--color-bg-raised)',
        surface:       'var(--color-surface)',
        'surface-2':   'var(--color-surface-2)',
        subtle:        'var(--color-subtle)',
        text:          'var(--color-text)',
        'text-muted':  'var(--color-text-muted)',
        'text-faint':  'var(--color-text-faint)',
        accent:        'var(--color-accent)',
        'accent-dark': 'var(--color-accent-dark)',
        'accent-bright':'var(--color-accent-bright)',
        'accent-soft': 'var(--color-accent-soft)',
        'accent-glow': 'var(--color-accent-glow)',
        border:        'var(--color-border)',
        'border-dark': 'var(--color-border-dark)',
        success:       'var(--color-success)',
        error:         'var(--color-error)',

        // ── Bone: the light editorial bands ──────────────────────────────
        bone:            'var(--color-bone)',
        'bone-surface':  'var(--color-bone-surface)',
        'bone-subtle':   'var(--color-bone-subtle)',
        'bone-border':   'var(--color-bone-border)',
        ink:             'var(--color-ink)',
        'ink-muted':     'var(--color-ink-muted)',

        // ── Obsidian & Ember, literal ────────────────────────────────────
        // Section files that pin exact hex inline (the design is fixed per
        // section) can also reach these by name.
        obsidian:       '#070B18',
        'obsidian-2':   '#0C1223',
        ember:          '#E11D35',
        'ember-deep':   '#B7102A',
        'ember-bright': '#FF3B4E',

        // ── Material-style aliases kept alive for already-ported sections ─
        'primary':                   'var(--color-accent)',
        'on-primary':                '#ffffff',
        'primary-container':         'var(--color-accent-dark)',
        'secondary':                 'var(--color-text)',
        'on-secondary':              'var(--color-bg)',
        'tertiary':                  'var(--color-accent-dark)',
        'background':                'var(--color-bg)',
        'on-background':             'var(--color-text)',
        'surface-dim':               '#0A0F1C',
        'surface-bright':            'var(--color-surface-2)',
        'surface-container-lowest':  '#05080F',
        'surface-container-low':     'var(--color-subtle)',
        'surface-container':         'var(--color-surface)',
        'surface-container-high':    'var(--color-surface-2)',
        'surface-container-highest': '#1E2942',
        'surface-variant':           'var(--color-surface)',
        'on-surface':                'var(--color-text)',
        'on-surface-variant':        'var(--color-text-muted)',
        'outline':                   'var(--color-text-faint)',
        'outline-variant':           'var(--color-border)',
        'inverse-surface':           'var(--color-bone)',
        'inverse-on-surface':        'var(--color-ink)',
        'inverse-primary':           'var(--color-accent-bright)',
        'error-container':           'rgba(239,68,68,0.14)',
        'on-error-container':        '#FCA5A5',
        'surface-tint':              'var(--color-accent)',
        'data-blue':                 '#00B4FF',
        'soft-teal':                 '#77C1C1',
        'alvis-red':                 'var(--color-accent)',
        'border-glass':              'rgba(244,241,236,0.10)',
        'surface-glass':             'rgba(18,26,46,0.62)',
      },
      transitionTimingFunction: {
        expo:  'cubic-bezier(0.16, 1, 0.3, 1)',
        power: 'cubic-bezier(0.33, 1, 0.68, 1)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
        // Stitch aliases (map to same underlying vars)
        'display-lg':  ['var(--font-display)', 'sans-serif'],
        'headline-md': ['var(--font-display)', 'sans-serif'],
        'headline-xl': ['var(--font-display)', 'sans-serif'],
        'label-caps':  ['var(--font-display)', 'sans-serif'],
        'body-lg':     ['var(--font-body)', 'sans-serif'],
        'body-md':     ['var(--font-body)', 'sans-serif'],
      },
      fontSize: {
        // The hero headline. Uppercase, tight, and big enough to be the only
        // thing on screen that matters.
        // Sized so the full hero composition — eyebrow, headline, copy, CTAs
        // and the slide rail — still fits inside 100svh on a 900px-tall laptop.
        // Any bigger and the social proof falls below the fold, which is the
        // one thing the research says must stay in the first viewport.
        'display-3xl': ['clamp(2.35rem, 5vw, 4.5rem)', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'display-2xl': ['clamp(3rem, 8vw, 6rem)',     { lineHeight: '1.0',  letterSpacing: '-0.03em' }],
        'display-xl':  ['clamp(2.5rem, 6vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display-lg':  ['clamp(2rem, 4vw, 3.5rem)',   { lineHeight: '1.1',  letterSpacing: '-0.02em' }],
        'display-md':  ['clamp(1.5rem, 3vw, 2.5rem)', { lineHeight: '1.2',  letterSpacing: '-0.015em' }],
        'body-lg':     ['1.125rem', { lineHeight: '1.7' }],
        'body-md':     ['1rem',     { lineHeight: '1.6' }],
        'body-sm':     ['0.875rem', { lineHeight: '1.5' }],
        'label':       ['0.75rem',  { lineHeight: '1', letterSpacing: '0.1em' }],
        // Stitch additions
        'headline-xl':       ['48px',  { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-xl-mobile':['32px',  { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-md':       ['32px',  { lineHeight: '1.3', fontWeight: '600' }],
        'label-caps':        ['12px',  { lineHeight: '1.0', letterSpacing: '0.1em', fontWeight: '700' }],
      },
      spacing: {
        'section-gap':    '160px',
        'margin-mobile':  '20px',
        'gutter':         '32px',
        'container-max':  '1280px',
      },
      maxWidth: {
        '8xl':           '88rem',
        'container-max': '1280px',
      },
    },
  },
  plugins: [],
}

export default config
