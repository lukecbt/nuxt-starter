// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  // Ignore formatting rules for everything except app and server
  {
    ignores: ['types/**/*', '*.config.*', 'coverage/**/*', 'dist/**/*', '.nuxt/**/*']
  },
  // Custom rules only for app and server directories
  {
    files: ['app/**/*', 'server/**/*'],
    rules: {
      // Enforce single quotes
      'quotes': ['error', 'single', { 'avoidEscape': true }],

      // Enforce tab indentation
      'indent': ['error', 'tab', { 'SwitchCase': 1 }],

      // Disable conflicting Nuxt/Prettier indentation rules
			'@stylistic/indent': 'off',
      '@stylistic/no-tabs': 'off',
      'no-tabs': 'off',
      'prettier/prettier': 'off',

      // Vue-specific rules for component formatting
      'vue/max-attributes-per-line': ['error', {
        'singleline': 1,
        'multiline': 1
      }],
      'vue/first-attribute-linebreak': ['error', {
        'singleline': 'ignore',
        'multiline': 'below'
      }],
      'vue/html-indent': ['error', 'tab'],
      'vue/script-indent': ['error', 'tab', { 'baseIndent': 0 }],

      // Ensure self-closing components
      'vue/html-self-closing': ['error', {
        'html': {
          'void': 'never',
          'normal': 'always',
          'component': 'always'
        },
        'svg': 'always',
        'math': 'always'
      }],

      // Allow 'any' type usage
      '@typescript-eslint/no-explicit-any': 'off'
    }
  }
)
