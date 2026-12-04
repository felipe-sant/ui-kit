import assert from "node:assert/strict"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }

export const MINIMUM_CONTROL_CONTRAST = 3

type Theme = "light" | "dark"

const luminanceOf = (hex: string): number => {
    const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    const [red, green, blue] = channels.map((channel) =>
        channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    ) as [number, number, number]
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

const colorOf = (tokenName: string, theme: Theme): string => {
    const token = designSystemTokens.color.tokens.find((candidate) => candidate.name === tokenName)
    assert.ok(token, `falta o token ${tokenName}`)
    const value = token.value
    assert.ok(typeof value === "object" && value !== null, `o token ${tokenName} não tem valor por tema`)
    const color = value[theme]
    assert.ok(typeof color === "string", `o token ${tokenName} não tem cor no tema ${theme}`)
    return color
}

export const contrastOverPage = (tokenName: string, theme: Theme): number => {
    const [lighter, darker] = [luminanceOf(colorOf(tokenName, theme)), luminanceOf(colorOf("bg-page", theme))].sort(
        (a, b) => b - a
    ) as [number, number]
    return (lighter + 0.05) / (darker + 0.05)
}

export const borderTokenOf = (declarations: string): string | undefined =>
    declarations.match(/border(?:-color)?:[^;]*var\(--(border-[a-z]+)\)/)?.[1]
