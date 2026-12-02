export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0A',
        charcoal: '#121212',
        graphite: '#1B1B1B',
        champagne: {
          DEFAULT: '#C8A96A',
          light: '#DFC58E',
          dark: '#9E8047',
          muted: 'rgba(200, 169, 106, 0.25)',
        },
        ivory: {
          DEFAULT: '#F4EFE6',
          muted: '#C8C0B4',
          subtle: '#8A8378',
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
