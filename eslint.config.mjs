import next from "eslint-config-next"

export default [
  // Use Next.js recommended ESLint rules (flat config-compatible)
  {
    ignores: [".next/**", "node_modules/**", ".venv/**", "**/.venv/**"],
  },
  ...next,
]

