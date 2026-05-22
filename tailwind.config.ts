import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF8C00',
        'primary-dark': '#E07B00',
        'dark': '#111111',
        'dark-gray': '#333333',
        'gray-light': '#F5F5F5',
        'topbar': '#222222',
      },
    },
  },
  plugins: [],
}
export default config
