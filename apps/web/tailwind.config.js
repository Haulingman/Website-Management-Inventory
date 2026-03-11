/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#6366f1",
                "primary-hover": "#4f46e5",
                "background-light": "#f8fafc",
                "background-dark": "#0f172a",
                "surface-dark": "#1e293b",
                "border-dark": "#334155",
                "text-secondary": "#94a3b8",
                "success": "#10b981",
                "warning": "#f59e0b",
                "danger": "#ef4444",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}
