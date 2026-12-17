import type CssDeclaration from "./types/CssDeclaration.ts"
import type DesignTokens from "./types/DesignTokens.ts"
import type MotionToken from "./types/MotionToken.ts"
import type PlainToken from "./types/PlainToken.ts"
import type TextStyleGroup from "./types/TextStyleGroup.ts"
import type ThemeName from "./types/ThemeName.ts"
import type ThemedDeclaration from "./types/ThemedDeclaration.ts"
import type ThemedToken from "./types/ThemedToken.ts"

const LIGHT_THEME: ThemeName = "light"
const DARK_THEME: ThemeName = "dark"
const INDENT = "    "
const BAND_SELECTOR = '[data-surface="band"]'
const BAND_FOCUS_RING: CssDeclaration = { name: "focus-ring", value: "var(--brand-variant)" }

const colorSchemeOf = (theme: ThemeName): CssDeclaration => ({ name: "color-scheme", value: theme, property: true })

const requireThemeValue = (token: ThemedToken, theme: ThemeName): string => {
    const themeValue = token.value?.[theme]
    if (themeValue === undefined) {
        throw new Error(`O token ${token.name} não tem valor para o tema ${theme}`)
    }
    return themeValue
}

const buildThemedDeclarations = (tokens: ThemedToken[]): ThemedDeclaration[] =>
    tokens.map((token) => ({
        name: token.name,
        light: requireThemeValue(token, LIGHT_THEME),
        dark: requireThemeValue(token, DARK_THEME)
    }))

const buildPlainDeclarations = (tokens: PlainToken[]): CssDeclaration[] =>
    tokens.map((token) => ({ name: token.name, value: token.value }))

const buildMotionDeclarations = (tokens: MotionToken[]): CssDeclaration[] =>
    tokens.map((token) => ({ name: token.name, value: token.value }))

const buildReducedMotionDeclarations = (tokens: MotionToken[]): CssDeclaration[] =>
    tokens.flatMap((token) => (token.reduced === undefined ? [] : [{ name: token.name, value: token.reduced }]))

const buildFamilyDeclarations = (families: Record<string, string> = {}): CssDeclaration[] =>
    Object.entries(families).map(([name, value]) => ({ name: `font-${name}`, value }))

const STYLE_PROPERTIES = [
    ["fontSize", "font-size"],
    ["lineHeight", "line-height"],
    ["fontWeight", "font-weight"],
    ["letterSpacing", "letter-spacing"]
] as const

const buildTextStyleDeclarations = (groups: TextStyleGroup[] = []): CssDeclaration[] =>
    groups
        .flatMap((group) => group.styles)
        .flatMap((style) =>
            STYLE_PROPERTIES.flatMap(([property, prefix]) => {
                const propertyValue = style[property]
                return propertyValue === undefined
                    ? []
                    : [{ name: `${prefix}-${style.name}`, value: String(propertyValue) }]
            })
        )

const assertUniqueNames = (declarations: { name: string }[]): void => {
    const seen = new Set<string>()
    for (const { name } of declarations) {
        if (seen.has(name)) {
            throw new Error(`O token ${name} está repetido`)
        }
        seen.add(name)
    }
}

const formatDeclarations = (declarations: CssDeclaration[], indent: string): string =>
    declarations
        .map(({ name, value, property }) => `${indent}${property ? "" : "--"}${name}: ${value};`)
        .join("\n")

const formatBlock = (selector: string, declarations: CssDeclaration[], indent = ""): string =>
    `${indent}${selector} {\n${formatDeclarations(declarations, indent + INDENT)}\n${indent}}`

const buildTokensCss = (tokens: DesignTokens): string => {
    const motionTokens = tokens.motion?.tokens ?? []
    const themed = [
        ...buildThemedDeclarations(tokens.color?.tokens ?? []),
        ...buildThemedDeclarations(tokens.shadow?.tokens ?? [])
    ]
    const plain = [
        ...buildFamilyDeclarations(tokens.type?.families),
        ...buildTextStyleDeclarations(tokens.type?.groups),
        ...buildPlainDeclarations(tokens.fontWeight?.tokens ?? []),
        ...buildPlainDeclarations(tokens.letterSpacing?.tokens ?? []),
        ...buildPlainDeclarations(tokens.lineHeight?.tokens ?? []),
        ...buildPlainDeclarations(tokens.spacing?.tokens ?? []),
        ...buildPlainDeclarations(tokens.radius?.tokens ?? []),
        ...buildMotionDeclarations(motionTokens),
        ...buildPlainDeclarations(tokens.layout?.tokens ?? []),
        ...buildPlainDeclarations(tokens.gradient?.tokens ?? [])
    ]

    assertUniqueNames([...themed, ...plain])

    const hasDarkTheme = themed.some(({ light, dark }) => light !== dark)
    const lightDeclarations = [
        ...(hasDarkTheme ? [colorSchemeOf(LIGHT_THEME)] : []),
        ...themed.map(({ name, light }) => ({ name, value: light })),
        ...plain
    ]
    const darkDeclarations = [
        colorSchemeOf(DARK_THEME),
        ...themed.filter(({ light, dark }) => light !== dark).map(({ name, dark }) => ({ name, value: dark }))
    ]

    const blocks = [formatBlock(":root", lightDeclarations)]

    if (hasDarkTheme) {
        blocks.push(formatBlock(`:root[data-theme="${DARK_THEME}"]`, darkDeclarations))
        blocks.push(
            `@media (prefers-color-scheme: dark) {\n${formatBlock(`:root:not([data-theme="${LIGHT_THEME}"])`, darkDeclarations, INDENT)}\n}`
        )
    }

    const reducedMotion = buildReducedMotionDeclarations(motionTokens)
    if (reducedMotion.length > 0) {
        blocks.push(formatBlock(':root[data-motion="reduced"]', reducedMotion))
        blocks.push(
            `@media (prefers-reduced-motion: reduce) {\n${formatBlock(":root:not([data-motion])", reducedMotion, INDENT)}\n}`
        )
    }

    blocks.push(formatBlock(BAND_SELECTOR, [BAND_FOCUS_RING]))

    return `${blocks.join("\n\n")}\n`
}

export default buildTokensCss
