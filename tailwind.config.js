const { createGlobPatternsForDependencies } = require('@nx/angular/tailwind');
const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        join(__dirname, '{apps,libs}/**/!(*.stories|*.spec).{ts,html}'),
        ...createGlobPatternsForDependencies(__dirname),
    ],
    theme: {
        extend: {
            colors: {
                'brand-dark': '#121212',
                'brand-surface': '#1E1E1E',
                'brand-accent': '#FBBF24',
                'brand-text-light': '#E5E7EB',
                'brand-text-muted': '#9CA3AF',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    darkMode: ['class', '[data-mode="dark"]'],
    plugins: [require('@tailwindcss/typography'), require('@tailwindcss/forms')],
};
