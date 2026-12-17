import type FallbackFont from "./FallbackFont.ts"
import type FontFile from "./FontFile.ts"
import type MotionToken from "./MotionToken.ts"
import type PlainToken from "./PlainToken.ts"
import type TextStyleGroup from "./TextStyleGroup.ts"
import type ThemedToken from "./ThemedToken.ts"

interface DesignTokens {
    color?: { tokens: ThemedToken[] }
    shadow?: { tokens: ThemedToken[] }
    type?: {
        fonts?: FontFile[]
        fallbacks?: FallbackFont[]
        families?: Record<string, string>
        groups?: TextStyleGroup[]
    }
    fontWeight?: { tokens: PlainToken[] }
    letterSpacing?: { tokens: PlainToken[] }
    lineHeight?: { tokens: PlainToken[] }
    spacing?: { tokens: PlainToken[] }
    radius?: { tokens: PlainToken[] }
    motion?: { tokens: MotionToken[] }
    layout?: { tokens: PlainToken[] }
    gradient?: { tokens: PlainToken[] }
}

export type { DesignTokens as default }
