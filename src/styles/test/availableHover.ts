const exclusions = [":not(:disabled)", ':not([aria-disabled="true"])']
const groupingPseudos = [":is(", ":where("]

const splitCompounds = (selector: string): string[] => {
    const compounds: string[] = []
    let current = ""
    let depth = 0

    for (const character of selector) {
        if (character === "(" || character === "[") depth += 1
        if (character === ")" || character === "]") depth -= 1
        if (depth === 0 && /[\s>+~]/.test(character)) {
            compounds.push(current)
            current = ""
        } else {
            current += character
        }
    }

    return [...compounds, current].filter((compound) => compound !== "")
}

const removeGroupings = (compound: string): string => {
    const starts = groupingPseudos.map((pseudo) => compound.indexOf(pseudo)).filter((index) => index !== -1)
    if (starts.length === 0) return compound

    const start = Math.min(...starts)
    let depth = 0
    for (let index = compound.indexOf("(", start); index < compound.length; index += 1) {
        if (compound[index] === "(") depth += 1
        if (compound[index] === ")") depth -= 1
        if (depth === 0) return removeGroupings(compound.slice(0, start) + compound.slice(index + 1))
    }
    return compound.slice(0, start)
}

export const hasExclusionsOnHover = (selector: string, component: string): boolean => {
    const hoverCompounds = splitCompounds(selector).filter(
        (compound) => compound.includes(component) && compound.includes(":hover")
    )

    return (
        hoverCompounds.length > 0 &&
        hoverCompounds.every((compound) => {
            const direct = removeGroupings(compound)
            return exclusions.every((exclusion) => direct.includes(exclusion))
        })
    )
}
