import { findBlockEnd } from "./findBlockEnd.ts"

export const extractMediaBlocks = (css: string, query: string): string => {
    const header = `@media ${query}`
    let result = ""
    let index = css.indexOf(header)

    while (index !== -1) {
        const openingBrace = css.indexOf("{", index)
        const blockEnd = findBlockEnd(css, openingBrace)

        result += css.slice(openingBrace + 1, blockEnd)
        index = css.indexOf(header, blockEnd)
    }

    return result
}
