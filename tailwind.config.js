/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F6F4',
          100: '#E0EBE5',
          200: '#C2D7CC',
          300: '#97BAA9',
          400: '#679780',
          500: '#42765F',
          600: '#2E5B48',
          700: '#244B3A',
          800: '#1B3A2D',
          900: '#142B21',
          950: '#0C1A14',
        },
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EE',
          200: '#F3ECE0',
          300: '#E8DDCA',
          400: '#D8C7AB',
          500: '#C4AD8A',
        },
        gold: {
          100: '#F6EED9',
          200: '#EBD9AE',
          300: '#DEC17E',
          400: '#CFA958',
          500: '#C2953B',
          600: '#A47829',
          700: '#815C1E',
        },
        spice: {
          500: '#9E3E26',
          600: '#84311D',
          700: '#6A2515',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(20, 43, 33, 0.08)',
        'card': '0 12px 36px -12px rgba(20, 43, 33, 0.10)',
        'elevated': '0 24px 60px -18px rgba(12, 26, 20, 0.22)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-in-right': 'slideInRight 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'scale-in': 'scaleIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'shimmer': 'shimmer 1.6s linear infinite',
        'float-soft': 'floatSoft 4s ease-in-out infinite',
        'ken-burns': 'kenBurns 14s ease-out forwards',
        'intro-logo': 'introLogo 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'intro-tagline': 'introTagline 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'hairline-grow': 'hairlineGrow 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        kenBurns: {
          '0%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1.10)' },
        },
        introLogo: {
          '0%': { opacity: '0', transform: 'scale(0.93) translateY(10px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        introTagline: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        hairlineGrow: {
          '0%': { opacity: '0', transform: 'scaleX(0)' },
          '100%': { opacity: '1', transform: 'scaleX(1)' },
        },
      },
    },
  },
  plugins: [],
};
