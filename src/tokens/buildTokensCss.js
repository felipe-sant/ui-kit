const LIGHT_THEME = "light"
const DARK_THEME = "dark"
const INDENT = "    "

const requireThemeValue = (token, theme) => {
    const themeValue = token.value?.[theme]
    if (themeValue === undefined) {
        throw new Error(`O token ${token.name} não tem valor para o tema ${theme}`)
    }
    return themeValue
}

const buildThemedDeclarations = (tokens) =>
    tokens.map((token) => ({
        name: token.name,
        light: requireThemeValue(token, LIGHT_THEME),
        dark: requireThemeValue(token, DARK_THEME)
    }))

const buildPlainDeclarations = (tokens) => tokens.map((token) => ({ name: token.name, value: token.value }))

const buildFamilyDeclarations = (families = {}) =>
    Object.entries(families).map(([name, value]) => ({ name: `font-${name}`, value }))

const STYLE_PROPERTIES = [
    ["fontSize", "font-size"],
    ["lineHeight", "line-height"],
    ["fontWeight", "font-weight"],
    ["letterSpacing", "letter-spacing"]
]

const buildTextStyleDeclarations = (groups = []) =>
    groups
        .flatMap((group) => group.styles)
        .flatMap((style) =>
            STYLE_PROPERTIES.filter(([property]) => style[property] !== undefined).map(([property, prefix]) => ({
                name: `${prefix}-${style.name}`,
                value: String(style[property])
            }))
        )

const assertUniqueNames = (declarations) => {
    const seen = new Set()
    for (const { name } of declarations) {
        if (seen.has(name)) {
            throw new Error(`O token ${name} está repetido`)
        }
        seen.add(name)
    }
}

const formatDeclarations = (declarations, indent) =>
    declarations.map(({ name, value }) => `${indent}--${name}: ${value};`).join("\n")

const formatBlock = (selector, declarations, indent = "") =>
    `${indent}${selector} {\n${formatDeclarations(declarations, indent + INDENT)}\n${indent}}`

const buildTokensCss = (tokens) => {
    const themed = [
        ...buildThemedDeclarations(tokens.color?.tokens ?? []),
        ...buildThemedDeclarations(tokens.shadow?.tokens ?? [])
    ]
    const plain = [
        ...buildFamilyDeclarations(tokens.type?.families),
        ...buildTextStyleDeclarations(tokens.type?.groups),
        ...buildPlainDeclarations(tokens.spacing?.tokens ?? []),
        ...buildPlainDeclarations(tokens.radius?.tokens ?? [])
    ]

    assertUniqueNames([...themed, ...plain])

    const lightDeclarations = [...themed.map(({ name, light }) => ({ name, value: light })), ...plain]
    const darkDeclarations = themed
        .filter(({ light, dark }) => light !== dark)
        .map(({ name, dark }) => ({ name, value: dark }))

    const blocks = [formatBlock(":root", lightDeclarations)]

    if (darkDeclarations.length > 0) {
        blocks.push(formatBlock(`:root[data-theme="${DARK_THEME}"]`, darkDeclarations))
        blocks.push(
            `@media (prefers-color-scheme: dark) {\n${formatBlock(`:root:not([data-theme="${LIGHT_THEME}"])`, darkDeclarations, INDENT)}\n}`
        )
    }

    return `${blocks.join("\n\n")}\n`
}

export default buildTokensCss
