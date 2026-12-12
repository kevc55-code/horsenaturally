import type { Config } from 'tailwindcss'

// Palette and type taken from the original Horse naturally site
// (horsenaturally.com): olive green bars, pale sage cards, Poppins headings
// over Roboto text.
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#82A731', // header, green sections, footer
          dark: '#5A663D', // dark olive sections, links
          darker: '#434D2E', // buttons, contact pill
          sage: '#AABC81',
          light: '#D8E2C1', // pale sections and cards
          pale: '#EEF3E3',
        },
        ink: '#323335',
      },
      fontFamily: {
        sans: ['var(--font-roboto)', 'Helvetica', 'Arial', 'sans-serif'],
        heading: ['var(--font-poppins)', 'Helvetica', 'Arial', 'sans-serif'],
        serif: ['var(--font-poppins)', 'Helvetica', 'Arial', 'sans-serif'],
      },
      maxWidth: {
        site: '1080px',
      },
      boxShadow: {
        card: '0 12px 18px -6px rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
}
export default config
