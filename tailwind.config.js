/** Herakliv Learning · tailwind.config.js
 *  Helvethia design tokens, keyed to the CSS variables in src/index.css. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--hv-bg)',
        surface: 'var(--hv-surface)',
        'surface-alt': 'var(--hv-surface-alt)',
        ink: 'var(--hv-ink)',
        'ink-soft': 'var(--hv-ink-soft)',
        'ink-mute': 'var(--hv-ink-mute)',
        hairline: 'var(--hv-hairline)',
        'hairline-soft': 'var(--hv-hairline-soft)',
        crimson: {
          DEFAULT: 'var(--hv-crimson)',
          ink: 'var(--hv-crimson-ink)',
          soft: 'var(--hv-crimson-soft)',
          glow: 'var(--hv-crimson-glow)',
        },
        navy: {
          DEFAULT: 'var(--hv-navy)',
          ink: 'var(--hv-navy-ink)',
          soft: 'var(--hv-navy-soft)',
        },
        gold: {
          DEFAULT: 'var(--hv-gold)',
          soft: 'var(--hv-gold-soft)',
          ink: 'var(--hv-gold-ink)',
        },
        emerald: {
          DEFAULT: 'var(--hv-emerald)',
          soft: 'var(--hv-emerald-soft)',
          ink: 'var(--hv-emerald-ink)',
        },
      },
      fontFamily: {
        // Klee One sits behind the Latin faces, so any kana or kanji in running text picks it up.
        serif: ['Newsreader', '"Klee One"', 'Georgia', 'serif'],
        sans: ['Geist', '"Klee One"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono"', '"Klee One"', 'ui-monospace', 'monospace'],
        jp: ['"Klee One"', '"Hiragino Sans"', '"Noto Sans JP"', 'sans-serif'],
      },
      borderRadius: { sm: '6px', md: '10px', lg: '16px', xl: '24px' },
      boxShadow: {
        'hv-sm': '0 1px 2px rgba(26,28,36,.04), 0 1px 1px rgba(26,28,36,.03)',
        'hv-md': '0 6px 20px -8px rgba(26,28,36,.10), 0 2px 6px -2px rgba(26,28,36,.06)',
        'hv-lg': '0 20px 50px -16px rgba(26,28,36,.18), 0 8px 20px -10px rgba(26,28,36,.08)',
        'hv-btn-crimson': '0 1px 2px rgba(122,31,51,0.3)',
      },
      letterSpacing: {
        tightish: '-0.015em',
        tighter: '-0.025em',
        tightest: '-0.035em',
        widish: '0.06em',
        widerish: '0.10em',
      },
      backgroundImage: {
        'hv-aurora': `
          radial-gradient(ellipse 800px 400px at 15% 0%, var(--hv-crimson-glow), transparent 60%),
          radial-gradient(ellipse 600px 500px at 90% 100%, rgba(46,58,85,0.10), transparent 60%),
          radial-gradient(ellipse 500px 300px at 50% 50%, rgba(197,143,58,0.08), transparent 60%)
        `,
      },
      keyframes: {
        'hv-rise': {
          from: { opacity: 0, transform: 'translateY(8px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: { 'hv-rise': 'hv-rise 240ms cubic-bezier(.2,.7,.3,1) both' },
    },
  },
  plugins: [],
};
