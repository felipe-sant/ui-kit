const exclusions = [":not(:disabled)", ':not([aria-disabled="true"])']
const HOVER = ":hover"

const nestingChange = (character: string): number => {
    if (character === "(" || character === "[") return 1
    if (character === ")" || character === "]") return -1
    return 0
}

const splitAtTopLevel = (text: string, startsPart: (character: string) => boolean): string[] => {
    const parts: string[] = []
    let current = ""
    let depth = 0

    for (const character of text) {
        if (depth === 0 && startsPart(character) && current !== "") {
            parts.push(current)
            current = ""
        }
        depth += nestingChange(character)
        current += character
    }

    return [...parts, current]
}

const splitCompounds = (selector: string): string[] => {
    const compounds: string[] = []
    let current = ""
    let depth = 0

    for (const character of selector) {
        depth += nestingChange(character)
        if (depth === 0 && /[\s>+~]/.test(character)) {
            compounds.push(current)
            current = ""
        } else {
            current += character
        }
    }

    return [...compounds, current].filter((compound) => compound !== "")
}

const simpleSelectorsOf = (compound: string): string[] => splitAtTopLevel(compound, (character) => /[:.[#]/.test(character))

export const hasExclusionsOnHover = (selector: string, component: string): boolean => {
    const hoverCompounds = splitCompounds(selector).filter((compound) => simpleSelectorsOf(compound).includes(HOVER))

    return (
        hoverCompounds.length > 0 &&
        hoverCompounds.every((compound) => {
            const simpleSelectors = simpleSelectorsOf(compound)
            return [component, ...exclusions].every((required) => simpleSelectors.includes(required))
        })
    )
}
