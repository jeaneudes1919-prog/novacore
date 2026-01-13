/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy-900': '#0f172a', // Fond principal (Bleu ardoise foncé, pas noir)
        'navy-800': '#1e293b', // Fond secondaire (Cartes)
        'cyber-blue': '#0ea5e9', // Sky 500 (Vif mais lisible)
        'tech-indigo': '#6366f1', // Indigo 500
        'success-green': '#10b981', // Emerald 500
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}