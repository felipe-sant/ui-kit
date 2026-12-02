import { findBlockEnd } from "./findBlockEnd.ts"

export const removeMediaBlocks = (css: string): string => {
    let result = ""
    let index = 0

    while (index < css.length) {
        const mediaStart = css.indexOf("@media", index)

        if (mediaStart === -1) {
            result += css.slice(index)
            break
        }

        result += css.slice(index, mediaStart)
        const openingBrace = css.indexOf("{", mediaStart)

        if (openingBrace === -1) {
            break
        }

        index = findBlockEnd(css, openingBrace) + 1
    }

    return result
}
