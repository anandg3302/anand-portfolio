export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 1px rgba(255,255,255,0.08), 0 16px 60px rgba(20, 20, 60, 0.2)'
      },
      colors: {
        surface: '#0C1123',
        surface2: '#11182f',
        accent: '#7C3AED',
        accent2: '#38BDF8'
      },
      backgroundImage: {
        radial: 'radial-gradient(circle at top, rgba(124,58,237,0.22), transparent 36%), radial-gradient(circle at right, rgba(56,189,248,0.16), transparent 28%)'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-150% 0' },
          '100%': { backgroundPosition: '150% 0' }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite'
      }
    }
  },
  plugins: []
};
