/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#fff8f0',
          100: '#ffefd8',
          200: '#ffd9a8',
          300: '#ffbd6e',
          400: '#f9a26c',
          500: '#e86f33',
          600: '#c85520',
          700: '#a03f15',
          800: '#7d3110',
          900: '#5e240c',
        },
        accent: {
          DEFAULT: '#FFD966',
          dark:    '#e6c245',
          light:   '#fff0b3',
        },
        warm: {
          bg:   '#FDF6EE',
          card: '#FFF9F4',
          text: '#3D2B1F',
          muted:'#8B6950',
        }
      },
      fontFamily: {
        sans:    ['"Noto Sans SC"', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        display: ['"ZCOOL XiaoWei"', '"Noto Serif SC"', 'STSong', 'serif'],
        serif:   ['"Noto Serif SC"', 'STSong', 'serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(232, 111, 51, 0.12)',
        'warm-lg': '0 8px 40px rgba(232, 111, 51, 0.18)',
        'card': '0 2px 16px rgba(61, 43, 31, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.6s ease forwards',
        'scroll': 'scroll 30s linear infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        scroll: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
    },
  },
  plugins: [],
};
