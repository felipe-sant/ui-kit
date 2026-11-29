import type ThemeName from "./ThemeName.ts"

interface ThemedToken {
    name: string
    usage?: string
    value?: Partial<Record<ThemeName, string>>
}

export type { ThemedToken as default }
