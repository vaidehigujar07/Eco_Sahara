/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FDFBF7',
          100: '#FBF9F5',
          200: '#F5F2EA',
          300: '#EAE4D7',
          400: '#D8CDB9',
          500: '#C2B39B',
        },
        forest: {
          50: '#F2F7F4',
          100: '#E1EFE8',
          200: '#C1DFC3',
          300: '#8FB996',
          400: '#4E8865',
          500: '#325E47',
          600: '#254836',
          700: '#1A3326',
          800: '#12241B',
          900: '#0B1610',
        },
        sage: {
          50: '#F4F7F5',
          100: '#E4ECF1',
          200: '#C4D7CC',
          300: '#A0B9AC',
          400: '#7A9A8B',
          500: '#5F7F70',
        },
        earth: {
          50: '#FAF4F0',
          100: '#F2D5C2',
          200: '#D9A27F',
          300: '#B38065',
          400: '#8C5E47',
          500: '#6B4431',
        },
        water: {
          50: '#F0F7F9',
          100: '#DDEEF2',
          200: '#9AC2CB',
          300: '#6A9CA9',
          400: '#4A7C89',
          500: '#345B65',
        },
        charcoal: {
          50: '#F6F8F7',
          100: '#E1E6E4',
          200: '#B8C2BE',
          300: '#8A9993',
          400: '#5B6963',
          500: '#3E4944',
          600: '#2D3733',
          700: '#1F2724',
          800: '#141A18',
          900: '#0A0E0D',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(31, 39, 36, 0.04), 0 1px 3px rgba(31, 39, 36, 0.02)',
        'card': '0 4px 20px rgba(31, 39, 36, 0.05)',
        'floating': '0 12px 32px rgba(31, 39, 36, 0.08)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
