/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cyber-black': 'var(--cyber-black)',
                'neon-cyan': 'var(--neon-cyan)',
                'neon-purple': 'var(--neon-purple)',
            },
            fontFamily: {
                'display': ['Orbitron', 'sans-serif'],
                'code': ['Space Mono', 'monospace'],
                'body': ['Outfit', 'sans-serif'],
            },
            animation: {
                'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            }
        },
    },
    plugins: [],
}
