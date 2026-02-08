/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Background layers
                'bg-primary': '#0a0a0f',
                'bg-secondary': '#12121a',
                'bg-tertiary': '#1a1a25',
                'bg-hover': '#252535',

                // Node category colors
                'node-input': '#3b82f6',
                'node-process': '#8b5cf6',
                'node-output': '#10b981',
                'node-model': '#f59e0b',
                'node-data': '#ec4899',
                'node-control': '#6b7280',

                // Accent colors
                'accent-primary': '#6366f1',
                'accent-secondary': '#8b5cf6',

                // Border colors
                'border-default': '#27273a',
                'border-active': '#6366f1',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
            },
            boxShadow: {
                'glow-primary': '0 0 20px rgba(99, 102, 241, 0.3)',
                'glow-node': '0 0 15px rgba(139, 92, 246, 0.2)',
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
    ],
}
