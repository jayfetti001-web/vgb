import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050505',
        ink: '#0a0a0b',
        champagne: '#d8bf86',
        ember: '#8c5b2f',
        bone: '#f2eee5'
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        vault: '0 30px 90px rgba(216, 191, 134, 0.16)'
      },
      backgroundImage: {
        'radial-lux': 'radial-gradient(circle at 50% 0%, rgba(216,191,134,0.18), transparent 32%), radial-gradient(circle at 80% 20%, rgba(140,91,47,0.13), transparent 28%)'
      }
    }
  },
  plugins: []
};

export default config;
