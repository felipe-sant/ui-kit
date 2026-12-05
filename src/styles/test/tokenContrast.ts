import assert from "node:assert/strict"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }

export const MINIMUM_CONTROL_CONTRAST = 3

type Theme = "light" | "dark"

export const THEMES: Theme[] = ["light", "dark"]

const luminanceOf = (hex: string): number => {
    const linearChannelAt = (start: number): number => {
        const channel = parseInt(hex.slice(start, start + 2), 16) / 255
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * linearChannelAt(1) + 0.7152 * linearChannelAt(3) + 0.0722 * linearChannelAt(5)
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
    const tokenLuminance = luminanceOf(colorOf(tokenName, theme))
    const pageLuminance = luminanceOf(colorOf("bg-page", theme))
    const lighter = Math.max(tokenLuminance, pageLuminance)
    const darker = Math.min(tokenLuminance, pageLuminance)
    return (lighter + 0.05) / (darker + 0.05)
}

export const borderTokenOf = (declarations: string): string | undefined =>
    declarations.match(/border(?:-color)?:[^;]*var\(--(border-[a-z]+)\)/)?.[1]
