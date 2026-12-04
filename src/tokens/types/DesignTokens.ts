import type MotionToken from "./MotionToken.ts"
import type PlainToken from "./PlainToken.ts"
import type TextStyleGroup from "./TextStyleGroup.ts"
import type ThemedToken from "./ThemedToken.ts"

interface DesignTokens {
    color?: { tokens: ThemedToken[] }
    shadow?: { tokens: ThemedToken[] }
    type?: { families?: Record<string, string>; groups?: TextStyleGroup[] }
    spacing?: { tokens: PlainToken[] }
    radius?: { tokens: PlainToken[] }
    motion?: { tokens: MotionToken[] }
    layout?: { tokens: PlainToken[] }
    gradient?: { tokens: PlainToken[] }
}

export type { DesignTokens as default }
