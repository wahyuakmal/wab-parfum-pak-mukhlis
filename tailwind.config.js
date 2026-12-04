export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#141414',
        charcoal: '#1E1C19',
        alabaster: '#FAF8F4',
        linen: '#F2EDE3',
        stone: '#E2DACB',
        ink: {
          DEFAULT: '#161513',
          muted: '#575148',
          subtle: '#847C70',
        },
        champagne: {
          DEFAULT: '#C8A96A',
          light: '#DFC58E',
          dark: '#9E7D3E',
          muted: 'rgba(158, 125, 62, 0.22)',
        },
        ivory: {
          DEFAULT: '#FAF8F4',
          muted: '#D7CFC2',
          subtle: '#A2998C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.24em',
        luxury: '0.16em',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
