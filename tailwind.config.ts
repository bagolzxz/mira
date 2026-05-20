import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{html,svelte,ts,js}'],
  theme: {
    extend: {
      colors: {
        // Soft cream + peach + dusk palette — warm, parental, calming.
        cream: {
          50: '#fdf9f3',
          100: '#fbf2e6',
          200: '#f7e6cd',
          300: '#f0d3a8',
          400: '#e6b87a',
          500: '#d99a52',
          600: '#bf7d3a'
        },
        peach: {
          100: '#ffe8d8',
          200: '#ffd0b0',
          300: '#ffae80',
          400: '#ff8a52',
          500: '#f56b30',
          600: '#d8521e'
        },
        dusk: {
          100: '#dbd5e9',
          200: '#b3a8cf',
          300: '#8c7ab5',
          400: '#6c5b9b',
          500: '#4d4078',
          600: '#352c55',
          700: '#241e3d',
          800: '#16122a',
          900: '#0d0a1c'
        },
        moon: '#fff3d6',
        ink: '#1a1525'
      },
      fontFamily: {
        // Editorial pairing — Fraunces (display, slab-serif modern) + Inter (UI)
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      },
      backgroundImage: {
        'starfield': 'radial-gradient(circle at 20% 30%, rgba(255,243,214,0.18) 0%, transparent 40%), radial-gradient(circle at 80% 60%, rgba(255,174,128,0.15) 0%, transparent 35%), radial-gradient(circle at 50% 90%, rgba(140,122,181,0.20) 0%, transparent 45%)',
        'cream-gradient': 'linear-gradient(180deg, #fdf9f3 0%, #fbf2e6 60%, #f7e6cd 100%)',
        'dusk-gradient': 'linear-gradient(180deg, #241e3d 0%, #16122a 50%, #0d0a1c 100%)'
      },
      boxShadow: {
        'pillow': '0 1px 0 0 rgba(255,255,255,0.6) inset, 0 20px 50px -20px rgba(53,44,85,0.18)',
        'glow': '0 0 30px -5px rgba(255,243,214,0.4)'
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      },
      animation: {
        twinkle: 'twinkle 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite'
      }
    }
  },
  plugins: []
} satisfies Config;
