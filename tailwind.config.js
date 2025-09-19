/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 14%, 96%)',
        'accent': 'hsl(197, 94%, 50%)',
        'danger': 'hsl(354, 70%, 54%)',
        'primary': 'hsl(217, 95%, 54%)',
        'success': 'hsl(150, 80%, 40%)',
        'surface': 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(220, 14%, 10%)',
        'text-secondary': 'hsl(220, 14%, 30%)',
        'dark': {
          'bg': 'hsl(220, 14%, 8%)',
          'surface': 'hsl(220, 14%, 12%)',
          'surface-elevated': 'hsl(220, 14%, 16%)',
          'text-primary': 'hsl(220, 14%, 95%)',
          'text-secondary': 'hsl(220, 14%, 70%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'xxl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 14%, 10%, 0.08)',
        'modal': '0 20px 48px hsla(220, 14%, 10%, 0.12)',
        'card-dark': '0 4px 12px hsla(220, 14%, 4%, 0.3)',
        'modal-dark': '0 20px 48px hsla(220, 14%, 4%, 0.5)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, hsl(217, 95%, 54%) 0%, hsl(197, 94%, 50%) 100%)',
        'gradient-purple': 'linear-gradient(135deg, hsl(270, 70%, 40%) 0%, hsl(240, 80%, 60%) 100%)',
        'gradient-dark': 'linear-gradient(135deg, hsl(220, 14%, 12%) 0%, hsl(220, 14%, 8%) 100%)',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}