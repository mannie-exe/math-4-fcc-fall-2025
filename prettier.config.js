// prettier.config.ts
/**
 * @see https://prettier.io/docs/en/configuration.html
 * @type {import("prettier").Config}
 */
const config = {
    // --- Core Black/Ruff Style ---
    printWidth: 88,
    singleQuote: false,
    trailingComma: "es5",
    semi: false,
    tabWidth: 4,

    // --- General Readability & Consistency ---
    useTabs: false,
    bracketSameLine: true,
    arrowParens: "always",

    // --- Plugins ---
    plugins: [],
}

export default config
