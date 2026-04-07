/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 1px rgba(59, 130, 246, 0.1), 0 10px 30px rgba(0, 0, 0, 0.08)',
        'glow-lg': '0 0 0 1px rgba(59, 130, 246, 0.15), 0 20px 50px rgba(0, 0, 0, 0.12)',
      },
      colors: {
        bg: '#f8fafc',
        'bg-secondary': '#f1f5f9',
        panel: 'rgba(255, 255, 255, 0.95)',
        panelStrong: 'rgba(255, 255, 255, 0.98)',
        line: 'rgba(59, 130, 246, 0.1)',
        accent: '#0ea5e9',
        accent2: '#7c3aed',
        accent3: '#16a34a',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui'],
      },
      backgroundImage: {
        'aurora-grid':
          'radial-gradient(circle at top left, rgba(14, 165, 233, 0.08), transparent 30%), radial-gradient(circle at top right, rgba(124, 58, 237, 0.08), transparent 28%), radial-gradient(circle at bottom, rgba(22, 163, 74, 0.06), transparent 35%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-120% 0' },
          '100%': { backgroundPosition: '120% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.8s linear infinite',
      },
    },
  },
  plugins: [],
};
