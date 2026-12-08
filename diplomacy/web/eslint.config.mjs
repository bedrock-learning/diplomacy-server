import js from '@eslint/js';
import react from 'eslint-plugin-react';
import globals from 'globals';

export default [{
    files: ['src/**/*.{js,jsx}'],
    languageOptions: {
        parserOptions: {ecmaFeatures: {jsx: true}},
        globals: {...globals.browser, ...globals.node}
    },
    plugins: {react},
    settings: {react: {version: 'detect'}},
    rules: {
        ...js.configs.recommended.rules,
        ...react.configs.recommended.rules,
        'no-prototype-builtins': 'off',
        semi: [2, 'always', {omitLastInOneLineBlock: true}]
    }
}];
