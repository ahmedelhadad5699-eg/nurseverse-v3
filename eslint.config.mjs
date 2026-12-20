// ESLint flat config — NurseVerse V3.
// Scope: hand-written source only. Generated curriculum/content data,
// build output and vendored assets are excluded (see ignores).
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';

export default tseslint.config(
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'android/**',
      'src/data/**',
      'src/content/gen/**',
      '**/*.gen.ts',
      '**/*.gen.tsx',
      'scripts/dev/**',
      'coverage/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
  {
    plugins: { 'react-hooks': reactHooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'warn' },
  },
  {
    files: ['**/*.{ts,tsx,js,mjs}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, __DEV__: 'readonly' },
    },
    rules: {
      // Existing codebase: `any` appears at native/JSON seams. Warn so new
      // code is nudged to types without failing the whole legacy tree.
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-undef': 'off', // TypeScript + globals cover this
      // React Native asset loading and lazy native modules use require()
      // by design (Metro static analysis); ESM import cannot replace it.
      '@typescript-eslint/no-require-imports': 'off',
      // Legacy @ts-ignore at native seams: warn, migrate opportunistically.
      '@typescript-eslint/ban-ts-comment': 'warn',
    },
  },
  {
    files: ['**/*.test.{ts,tsx}', 'jest.setup.js', '__mocks__/**'],
    languageOptions: { globals: { ...globals.jest, ...globals.node } },
  },
);
