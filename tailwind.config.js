import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Barlow', ...defaultTheme.fontFamily.sans],
                display: ['"Barlow Semi Condensed"', 'Barlow', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                keynis: {
                    navy: '#0A1C5A',
                    'navy-dark': '#06103A',
                    'navy-light': '#16296E',
                    red: '#DA0910',
                    'red-dark': '#A8070D',
                    gray: '#EEF0F4',
                },
            },
        },
    },

    plugins: [forms],
};
