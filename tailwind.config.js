/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          default: 'var(--bg-default)',
          surface: 'var(--bg-surface)',
          input: 'var(--bg-input)',
          overlay: 'var(--bg-overlay)',
        },
        border: {
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        primary: {
          main: 'var(--primary-main)',
          hover: 'var(--primary-hover)',
          pressed: 'var(--primary-pressed)',
          dim: 'var(--primary-dim)',
          glow: 'var(--primary-glow)',
        },
        text: {
          primary: 'var(--text-primary)',
          body: 'var(--text-body)',
          muted: 'var(--text-muted)',
          disabled: 'var(--text-disabled)',
          inverse: 'var(--text-inverse)',
        },
        status: {
          success: 'var(--status-success)',
          error: 'var(--status-error)',
          warning: 'var(--status-warning)',
          info: 'var(--status-info)',
        },
      },
      fontFamily: {
        headlines: ['var(--font-headlines)'],
        ui: ['var(--font-ui)'],
        mono: ['var(--font-mono)'],
      },
      spacing: {
        '0.5': 'var(--space-0-5)',
        '1': 'var(--space-1)',
        '1.5': 'var(--space-1-5)',
        '2': 'var(--space-2)',
        '3': 'var(--space-3)',
        '4': 'var(--space-4)',
        '6': 'var(--space-6)',
        '8': 'var(--space-8)',
      },
      borderRadius: {
        none: 'var(--radius-none)',
        xs: 'var(--radius-xs)',
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        full: 'var(--radius-full)',
      },
      zIndex: {
        floor: 'var(--z-floor)',
        elevated: 'var(--z-elevated)',
        sticky: 'var(--z-sticky)',
        overlay: 'var(--z-overlay)',
        toast: 'var(--z-toast)',
        cursor: 'var(--z-cursor)',
      },
      transitionDuration: {
        instant: 'var(--duration-instant)',
        fast: 'var(--duration-fast)',
        nav: 'var(--duration-nav)',
        breath: 'var(--duration-breath)',
      },
      transitionTimingFunction: {
        snap: 'var(--ease-snap)',
        linear: 'var(--ease-linear)',
        recoil: 'var(--ease-recoil)',
        out: 'var(--ease-out)',
        in: 'var(--ease-in)',
      },
    },
  },
  plugins: [],
}
