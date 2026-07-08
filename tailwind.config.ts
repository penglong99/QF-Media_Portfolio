import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#07111F',
        surface: '#0D1B2E',
        card: '#14253D',
        'card-light': '#1E355C',
        accent: {
          DEFAULT: '#4F7CFF',
          dim: '#2F4B7C',
          glow: '#86AEFC',
        },
        border: 'rgba(134, 174, 252, 0.16)',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Oswald', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      maxWidth: {
        content: '1320px',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(2, 12, 27, 0.6)',
        'glow-accent': '0 0 40px -8px rgba(79, 124, 255, 0.45)',
      },
      animation: {
        'fade-in': 'fadeIn 0.7s ease forwards',
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
        float: 'float 7s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        'pulse-glow': 'pulseGlow 3.5s ease-in-out infinite',
        grain: 'grain 1s steps(6) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '20%': { transform: 'translate(-2%,-3%)' },
          '40%': { transform: 'translate(-4%,2%)' },
          '60%': { transform: 'translate(2%,-4%)' },
          '80%': { transform: 'translate(3%,3%)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
