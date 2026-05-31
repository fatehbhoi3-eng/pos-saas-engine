/**
 * Path: /.eslintrc.js
 * Purpose: Global linting rules for all workspaces
 * Last Modified: 2026-05-30
 */

module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    es2022: true,
  },
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    // Enforce strict TypeScript types (no 'any')
    '@typescript-eslint/no-explicit-any': 'error',

    // Import ordering
    'sort-imports': [
      'error',
      {
        ignoreCase: true,
        ignoreDeclarationSort: true,
      },
    ],
  },
};