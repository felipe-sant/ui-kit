export const extractMediaBlocks = (css: string, query: string): string => {
    const header = `@media ${query}`
    let result = ""
    let index = css.indexOf(header)

    while (index !== -1) {
        let cursor = css.indexOf("{", index)
        const bodyStart = cursor + 1
        let depth = 0

        while (cursor < css.length) {
            if (css[cursor] === "{") {
                depth += 1
            } else if (css[cursor] === "}") {
                depth -= 1

                if (depth === 0) {
                    break
                }
            }

            cursor += 1
        }

        result += css.slice(bodyStart, cursor)
        index = css.indexOf(header, cursor)
    }

    return result
}
