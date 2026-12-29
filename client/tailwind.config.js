/** Design system: colours are sampled from the INDIGOST wordmark (blue → teal → lime). */
const blue = { 50: '#f1f7fc', 100: '#e0edf7', 200: '#c2daee', 300: '#93bfe0', 400: '#559bcb', 500: '#1f7ab5', 600: '#0a639f', 700: '#005393', 800: '#07426f', 900: '#0a3458', 950: '#062441' };
const teal = { 50: '#eef9f6', 100: '#d5f0e8', 200: '#aee1d2', 300: '#b4cf40', 400: '#97cf4a', 500: '#08a683', 600: '#067a63', 700: '#05624f', 800: '#064d40', 900: '#063f35' };
const neutral = { 50: '#f5f8fa', 100: '#ecf1f5', 200: '#dce5ec', 300: '#c3d0da', 400: '#5f7182', 500: '#536577', 600: '#44566a', 700: '#33455a', 800: '#22354a', 900: '#0f2436' };

/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: { DEFAULT: blue[700], hover: blue[800], light: blue[500] },
                secondary: { DEFAULT: teal[600], hover: teal[700], bright: teal[700] },
                accent: { DEFAULT: teal[600], hover: teal[700] },
                lime: '#b4cf40',
                navy: blue[950],
                line: neutral[200],
                'background-light': neutral[50],
                'background-dark': blue[950],
                'card-bg-light': '#ffffff',
                'card-bg-dark': blue[900],
                'text-main': neutral[900],
                'text-sub': neutral[600],
                'text-muted': neutral[500],
                'deep-indigo': blue[950],
                'text-dark': neutral[900],
                // Legacy utility names now resolve to brand colours, so no violet can slip back in.
                indigo: blue,
                emerald: teal,
                green: teal,
                gray: neutral,
                slate: neutral,
            },
            fontFamily: {
                display: ['"Sora Variable"', 'system-ui', 'sans-serif'],
                body: ['"Inter Variable"', 'system-ui', 'sans-serif'],
                sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
            },
            fontWeight: { black: '700', extrabold: '700' },
            borderRadius: { DEFAULT: '0.25rem', lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1rem', full: '9999px' },
            boxShadow: {
                card: '0 1px 2px rgba(6, 36, 65, 0.06)',
                raised: '0 12px 32px -16px rgba(6, 36, 65, 0.25)',
            },
        },
    },
    plugins: [],
};
