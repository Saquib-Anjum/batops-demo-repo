import tseslint from 'typescript-eslint';

export default [
  ...tseslint.configs.recommended,
  { rules: {
    'no-empty': 'error',
    'no-unreachable': 'error',
    'no-unneeded-ternary': 'warn',
    'max-depth': ['warn', 3],
    complexity: ['warn', 10]
  } }
];
