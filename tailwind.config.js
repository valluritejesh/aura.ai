/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        luxury: {
          deep: '#050505',
          obsidian: '#0B0B0D',
          black: '#111113',
          surface: '#151518',
          card: '#0E0E11',
          border: 'rgba(214, 179, 106, 0.15)',
        },
        ivory: {
          warm: '#F7F4EE',
          DEFAULT: '#EFE9DD',
          muted: '#C8C2B5',
          dark: '#9E988C',
        },
        gold: {
          champagne: '#D6B36A',
          soft: '#E7CB8A',
          bright: '#F4DFA6',
          muted: '#9D8148',
          dark: '#68542A',
          foil: 'rgba(214, 179, 106, 0.25)',
        },
        void: {
          950: '#050505',
          900: '#0B0B0D',
          850: '#111113',
          800: '#16161A',
          700: '#1D1D24',
          600: '#282832',
        },
        graphite: {
          900: '#0D0D10',
          800: '#131317',
          700: '#1C1C22',
          600: '#2A2A33',
          500: '#3E3E4B',
        },
        aura: {
          gold: '#D6B36A',
          champagne: '#E7CB8A',
          bright: '#F4DFA6',
          ivory: '#EFE9DD',
          amber: '#C59A45',
          energy: '#E5C07B',
          ruby: '#D97706',
          cyan: '#D6B36A', // gracefully map legacy aura-cyan to champagne gold
          blue: '#E7CB8A',
        },
        ai: {
          purple: '#B89B5F',
          indigo: '#D6B36A',
          cyan: '#E7CB8A',
          emerald: '#10b981',
          amber: '#D6B36A',
          rose: '#f43f5e',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Cinzel', 'Playfair Display', 'Plus Jakarta Sans', 'serif', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'glow-gold': '0 0 35px -5px rgba(214, 179, 106, 0.35)',
        'glow-gold-lg': '0 0 60px -8px rgba(214, 179, 106, 0.45)',
        'glow-champagne': '0 0 40px -6px rgba(231, 203, 138, 0.35)',
        'glow-ivory': '0 0 35px -5px rgba(239, 233, 221, 0.25)',
        'glow-cyan': '0 0 30px -4px rgba(214, 179, 106, 0.35)',
        'glow-cyan-lg': '0 0 50px -5px rgba(214, 179, 106, 0.45)',
        'glow-energy': '0 0 35px -5px rgba(214, 179, 106, 0.35)',
        'glow-indigo': '0 0 30px -5px rgba(214, 179, 106, 0.3)',
        'luxury-card': '0 25px 60px -15px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(231, 203, 138, 0.15)',
        'luxury-hover': '0 30px 70px -10px rgba(0, 0, 0, 0.95), 0 0 30px -5px rgba(214, 179, 106, 0.25), inset 0 1px 0 rgba(244, 223, 166, 0.3)',
        'hud-card': '0 25px 60px -15px rgba(0, 0, 0, 0.9), inset 0 1px 0 rgba(231, 203, 138, 0.12)',
        'hud-hover': '0 30px 70px -10px rgba(0, 0, 0, 0.95), 0 0 30px -5px rgba(214, 179, 106, 0.25), inset 0 1px 0 rgba(244, 223, 166, 0.25)',
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(to right, rgba(214, 179, 106, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 179, 106, 0.03) 1px, transparent 1px)',
        'radial-vignette': 'radial-gradient(circle at center, transparent 30%, #050505 90%)',
        'core-glow': 'radial-gradient(circle at center, rgba(214, 179, 106, 0.25) 0%, rgba(231, 203, 138, 0.1) 45%, transparent 70%)',
        'gold-sheen': 'linear-gradient(135deg, #F4DFA6 0%, #D6B36A 50%, #9D8148 100%)',
        'gold-foil': 'linear-gradient(135deg, rgba(244, 223, 166, 0.15) 0%, rgba(214, 179, 106, 0.05) 50%, rgba(157, 129, 72, 0.15) 100%)',
        'energy-sheen': 'linear-gradient(135deg, #F4DFA6 0%, #D6B36A 100%)',
        'luxury-surface': 'linear-gradient(180deg, rgba(21, 21, 24, 0.7) 0%, rgba(11, 11, 13, 0.9) 100%)',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        'spin-reverse': 'spin-reverse 22s linear infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'radar-sweep': 'radar-sweep 6s linear infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'laser-scan': 'laser-scan 4s ease-in-out infinite',
        'giggle': 'giggle 0.6s ease-in-out',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        'spin-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
        'radar-sweep': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'laser-scan': {
          '0%, 100%': { transform: 'translateY(-100%)' },
          '50%': { transform: 'translateY(100%)' },
        },
        'giggle': {
          '0%, 100%': { transform: 'scale(1) rotate(0deg)' },
          '20%': { transform: 'scale(1.06) rotate(-2deg)' },
          '40%': { transform: 'scale(1.08) rotate(2deg)' },
          '60%': { transform: 'scale(1.05) rotate(-1deg)' },
          '80%': { transform: 'scale(1.02) rotate(1deg)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
