export const findBlockEnd = (css: string, openingBraceIndex: number): number => {
    let depth = 0
    let cursor = openingBraceIndex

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

    return cursor
}
