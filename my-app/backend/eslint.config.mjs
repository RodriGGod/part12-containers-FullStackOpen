// eslint.config.mjs
import js from '@eslint/js'
import globals from 'globals'

export default [
  // 🔴 Ignora directorios generados / ajenos al server
  { ignores: ['dist/**', 'node_modules/**', 'public/**', 'requests/**'] },

  js.configs.recommended,

  {
    languageOptions: {
      globals: { ...globals.node }, // entorno Node
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
    },
  },
]
