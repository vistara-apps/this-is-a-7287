/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240 5.9% 10%)',
        accent: 'hsl(209 97% 55%)',
        border: 'hsl(240 5.9% 20%)',
        primary: 'hsl(240 5.9% 10%)',
        surface: 'hsl(240 5.9% 14.5%)',
        'text-muted': 'hsl(240 5.9% 60%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 2px 8px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 8px 32px hsla(0, 0%, 0%, 0.16)',
      },
    },
  },
  plugins: [],
}