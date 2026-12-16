/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090B',
        carbon: '#15171B',
        charcoal: '#1C1F26',
        platinum: {
          DEFAULT: '#C8CDD6',
          light: '#E5E9F0',
          dark: '#8C93A0',
        },
        ivory: '#F5F3EF',
        slateMuted: '#92949A',
      },
      fontFamily: {
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        hero: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        luxury: '0.22em',
        editorial: '0.14em',
      },
      backgroundImage: {
        'metallic-gradient':
          'linear-gradient(135deg, #FFFFFF 0%, #D4D9E2 46%, #8C93A0 100%)',
        'obsidian-radial':
          'radial-gradient(circle at 50% 45%, rgba(200,205,214,0.12) 0%, rgba(21,23,27,0.4) 40%, #08090B 78%)',
        'silver-halo':
          'radial-gradient(ellipse at 50% 40%, rgba(200,205,214,0.16) 0%, rgba(120,132,152,0.08) 38%, rgba(8,9,11,0) 72%)',
      },
      boxShadow: {
        'silver-glow': '0 0 60px -15px rgba(200, 205, 214, 0.22)',
        'luxury-card': '0 24px 64px -20px rgba(0, 0, 0, 0.85)',
      },
    },
  },
  plugins: [],
};
