import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Tight"', 'sans-serif'],
        display: ['"Inter Tight"', 'sans-serif'],
        editorial: ['"Instrument Serif"', '"PP Editorial New"', 'serif'],
        mono: ['"JetBrains Mono"', '"Geist Mono"', 'monospace'],
      },
      colors: {
        aamukh: {
          50: '#f4f6fb',
          100: '#e7ecf6',
          200: '#cfdaeb',
          300: '#aabedc',
          400: '#809dc9',
          500: '#5f7eb5',
          600: '#4b6398',
          700: '#3e4f7a',
          800: '#354366',
          900: '#2e3855',
          950: '#1b2235',
        },
        slate: {
          850: '#151e2e',
        },
        royal: '#1A237E',
        darkslateblue: '#483D8B',
        accent: '#483D8B',
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f4f4f5',
          dark: '#18181b',
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        'rotate-blob': 'rotate-blob 20s infinite linear',
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'pulse-glow': 'pulseGlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        'rotate-blob': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'royal-indigo': 'linear-gradient(135deg, #1A237E 0%, #483D8B 100%)',
        'glass-gradient': 'linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.3) 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glow': '0 0 24px rgba(72, 61, 139, 0.4)',
        'bento': '0px 2px 24px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
}
export default config