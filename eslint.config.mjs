import js from '@eslint/js';
import eslintPluginAstro from 'eslint-plugin-astro';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: [
      'dist/',
      '.astro/',
      '.cache/',
      'coverage/',
      'public/',
      'tina/__generated__/',
      // Vendored third-party code (Stripe WebGL gradient)
      'src/pages/mesh.js',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    // Astro's generated env.d.ts uses a triple-slash reference by design
    files: ['**/*.d.ts'],
    rules: {
      '@typescript-eslint/triple-slash-reference': 'off',
    },
  },
  {
    // Non-breaking spaces in page copy are intentional typography;
    // still flag irregular whitespace in code.
    files: ['**/*.astro'],
    rules: {
      'no-irregular-whitespace': ['error', { skipJSXText: true }],
    },
  },
  // Must come last to turn off rules that conflict with Prettier
  prettierConfig,
);
