import js from '@eslint/js';
import globals from 'globals';

export default [
    {
        ignores: ['assets/**'],
    },
    {
        files: ['dev-assets/js/**/*.js'],
        languageOptions: {
            globals: {
                ...globals.browser,
                SyntaxHighlighter: 'readonly',
            },
        },
        rules: js.configs.recommended.rules,
    },
];
