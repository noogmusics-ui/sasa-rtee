import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Custom kid-friendly palette
                'crayon-red': '#FF6B6B',
                'crayon-blue': '#4ECDC4',
                'crayon-yellow': '#FFE66D',
                'crayon-green': '#95E1D3',
                'paper-white': '#F7FFF7',
                'pencil-black': '#2C3E50',
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
