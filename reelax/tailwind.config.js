/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0B0D14',
          secondary: '#13151F',
          card: '#181B27',
          hover: '#1E2235',
        },
        accent: {
          purple: '#7C5CFC',
          'purple-light': '#9B7EFD',
          'purple-dim': '#2A1F5A',
          pink: '#FC5C9C',
          cyan: '#5CF0FC',
          green: '#22D3A4',
          orange: '#FC8C5C',
          yellow: '#FCE05C',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#9BA3BF',
          muted: '#5A6180',
          dim: '#3A4060',
        },
        border: {
          default: '#1E2235',
          light: '#252A3D',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        heading: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'card-glow': 'linear-gradient(135deg, rgba(124,92,252,0.08) 0%, rgba(124,92,252,0) 60%)',
      },
      boxShadow: {
        'glow-purple': '0 0 20px rgba(124,92,252,0.25)',
        'glow-sm': '0 0 10px rgba(124,92,252,0.15)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      }
    },
  },
  plugins: [],
}
