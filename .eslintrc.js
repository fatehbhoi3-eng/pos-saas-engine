/**
 * Path: /.eslintrc.js
 * Purpose: Global linting rules for all workspaces
 * Last Modified: 2026-05-30
 */

module.exports = {
  root: true, // Tells ESLint to stop looking for configs in parent folders
  env: {
    node: true,
    browser: true,
    es2022: true,
  },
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