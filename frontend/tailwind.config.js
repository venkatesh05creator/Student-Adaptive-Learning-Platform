/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          void: 'var(--bg-void)',
          deep: 'var(--bg-deep)',
          mid: 'var(--bg-mid)',
          float: 'var(--bg-float)',
        },
        glow: {
          primary: 'var(--glow-primary)',
          accent: 'var(--glow-accent)',
          success: 'var(--glow-success)',
          warn: 'var(--glow-warn)',
          danger: 'var(--glow-danger)',
        },
        text: {
          bright: 'var(--text-bright)',
          mid: 'var(--text-mid)',
          dim: 'var(--text-dim)',
        },
        border: {
          glow: 'var(--border-glow)',
          subtle: 'var(--border-subtle)',
        }
      },
      fontFamily: {
        display: ['Oxanium', 'Exo 2', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-med': 'float 6s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'typing-dot': 'typing-dot 0.6s infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.5' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'typing-dot': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-4px)' }
        }
      }
    },
  },
  plugins: [],
}
