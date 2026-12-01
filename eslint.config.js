import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import importX from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const importOrder = [
  'error',
  {
    groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index'], 'type'],
    pathGroups: [{ pattern: '@/**', group: 'internal' }],
    pathGroupsExcludedImportTypes: ['type'],
    'newlines-between': 'always',
    alphabetize: { order: 'asc', caseInsensitive: true },
  },
];

export default defineConfig([
  globalIgnores([
    'dist',
    'node_modules',
    'upload',
    'submission',
    'concept',
    'temp',
    'tmp',
    // Agent worktrees: a second checkout of this repo living inside it. Git
    // skips it through .git/info/exclude, which ESLint does not read, so
    // without this every page file is linted twice — once at a path where the
    // src/pages/** override does not match, so all 84 fail no-default-export.
    '.kilo',
    // The demo site's generated trees: a built copy of this app, a mirror of
    // docs/, and screenshots. Its hand-written scripts are linted, below.
    'demo-site/demo',
    'demo-site/Documentation',
    'demo-site/media',
    'docs',
  ]),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
    ],
    plugins: { 'import-x': importX },
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      'import-x/order': importOrder,
      'import-x/first': 'error',
      'import-x/no-duplicates': 'error',
      'import-x/no-default-export': 'error',
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/no-unnecessary-condition': 'off',
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      '@typescript-eslint/array-type': ['error', { default: 'array' }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      'jsx-a11y/no-autofocus': 'off',
      // Floating UI's refs.setReference / refs.setFloating are stable callback refs, a
      // documented pattern; the compiler rule and unbound-method both misread them.
      'react-hooks/refs': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'react-refresh/only-export-components': [
        'error',
        { allowConstantExport: true, allowExportNames: ['SLUG'] },
      ],
    },
  },
  {
    // Page files are the one place default exports are required: the registry globs them.
    files: ['src/pages/**/*.tsx'],
    rules: { 'import-x/no-default-export': 'off' },
  },
  {
    files: ['vite.config.ts'],
    rules: { 'import-x/no-default-export': 'off' },
  },
  {
    files: ['scripts/**/*.mjs', 'demo-site/*.mjs', 'eslint.config.js'],
    extends: [js.configs.recommended],
    languageOptions: { ecmaVersion: 2022, globals: globals.node },
  },
]);
