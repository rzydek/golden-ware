const { createGlobPatternsForDependencies } = require('@nx/angular/tailwind');
const { join } = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        join(__dirname, '{apps,libs}/**/!(*.stories|*.spec).{ts,html}'),
        ...createGlobPatternsForDependencies(__dirname),
    ],
    theme: {
        extend: {
            colors: {
                'dark-shade': {
                    '08': '#141414',
                    '10': '#1A1A1A',
                    '15': '#262626',
                    '20': '#333333',
                    '25': '#404040',
                    '30': '#4D4D4D',
                    '35': '#595959',
                    '40': '#666666',
                },
                'grey-shade': {
                    '50': '#7E7E81',
                    '60': '#98989A',
                    '70': '#B3B3B3',
                    '80': '#CCCCCC',
                    '90': '#E4E4E7',
                    '95': '#F1F1F3',
                    '97': '#F7F7F8',
                    '99': '#FCFCFD',
                },
                'yellow-shade': {
                    '55': '#FFD11A',
                    '60': '#FFD633',
                    '70': '#FFE066',
                    '80': '#FFEB99',
                    '90': '#FFF5CC',
                    '95': '#FFFAE5',
                    '97': '#FFFCF0',
                    '99': '#FBFBFE',
                },

                'background': 'hsl(var(--background))',
                'foreground': 'hsl(var(--foreground))',
                'surface': 'hsl(var(--surface))',
                'surface-foreground': 'hsl(var(--surface-foreground))',
                'accent': 'hsl(var(--accent))',
                'accent-foreground': 'hsl(var(--accent-foreground))',
                'muted': 'hsl(var(--muted))',
                'muted-foreground': 'hsl(var(--muted-foreground))',
                'border': 'hsl(var(--border))',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [
        require('@tailwindcss/typography'),
        require('@tailwindcss/forms'),
    ],
};
