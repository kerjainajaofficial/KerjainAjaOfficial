module.exports = {
    content: ["./*.html", "./js/*.js"],
    theme: {
      extend: {
        colors: {
          navy: { DEFAULT: '#142B4A', dark: '#0E1F36', light: '#1E3E68', text: '#172B4D' },
          cyanbrand: { DEFAULT: '#20A4D6', dark: '#1787B3', light: '#E6F6FC' },
          surface: '#F4F6F9',
          slatebrand: '#64748B',
          borderbrand: '#E2E8F0'
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', 'sans-serif'],
          display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif']
        },
        borderRadius: { card: '12px' },
        boxShadow: {
          soft: '0 4px 20px -2px rgba(20, 43, 74, 0.06)',
          card: '0 2px 12px rgba(20, 43, 74, 0.05)'
        }
      }
    },
    plugins: []
  };
  