import type CssDeclaration from "./types/CssDeclaration.ts"
import type DesignTokens from "./types/DesignTokens.ts"
import type FallbackFont from "./types/FallbackFont.ts"
import type FontFile from "./types/FontFile.ts"

const INDENT = "    "

const formatFontFace = (declarations: CssDeclaration[]): string =>
    `@font-face {\n${declarations.map(({ name, value }) => `${INDENT}${name}: ${value};`).join("\n")}\n}`

const fileNameOf = (file: string): string => file.slice(file.lastIndexOf("/") + 1)

const buildFontFace = (font: FontFile, fontsPath: string): string =>
    formatFontFace([
        { name: "font-family", value: `"${font.family}"` },
        { name: "src", value: `url("${fontsPath}/${fileNameOf(font.file)}") format("woff2")` },
        { name: "font-weight", value: font.weight },
        { name: "font-style", value: font.style },
        { name: "font-display", value: "swap" }
    ])

const buildFallbackFace = (fallback: FallbackFont): string =>
    formatFontFace([
        { name: "font-family", value: `"${fallback.family}"` },
        { name: "src", value: fallback.local.map((name) => `local("${name}")`).join(", ") },
        { name: "font-weight", value: fallback.weight },
        { name: "size-adjust", value: fallback.sizeAdjust },
        { name: "ascent-override", value: fallback.ascentOverride },
        { name: "descent-override", value: fallback.descentOverride },
        { name: "line-gap-override", value: fallback.lineGapOverride }
    ])

const buildFontsCss = (tokens: DesignTokens, fontsPath: string): string => {
    const faces = [
        ...(tokens.type?.fonts ?? []).map((font) => buildFontFace(font, fontsPath)),
        ...(tokens.type?.fallbacks ?? []).map(buildFallbackFace)
    ]

    return `${faces.join("\n\n")}\n`
}

export default buildFontsCss
