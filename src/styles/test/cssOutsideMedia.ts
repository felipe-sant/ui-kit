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
        let depth = 0
        let cursor = css.indexOf("{", mediaStart)

        if (cursor === -1) {
            break
        }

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

        index = cursor + 1
    }

    return result
}
