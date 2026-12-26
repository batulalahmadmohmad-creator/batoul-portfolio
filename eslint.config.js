import js from "@eslint/js"
import globals from "globals"
import react from "eslint-plugin-react"
import hooks from "eslint-plugin-react-hooks"

export default [
    { ignores: ["dist/**", "docs/**"] },
    {
        files: ["**/*.{js,jsx}"],
        languageOptions: {
            globals: globals.node,
            parserOptions: { ecmaFeatures: { jsx: true } }
        },
        plugins: { react },
        rules: {
            ...js.configs.recommended.rules,
            "react/jsx-uses-vars": "error",
            "react/jsx-uses-react": "error",
            "no-unused-vars": ["warn", { args: "none", caughtErrors: "none" }]
        }
    },
    {
        files: ["src/**/*.{js,jsx}"],
        languageOptions: { globals: globals.browser },
        plugins: { "react-hooks": hooks },
        rules: {
            "react-hooks/rules-of-hooks": "warn",
            "react-hooks/exhaustive-deps": "warn"
        }
    }
]
