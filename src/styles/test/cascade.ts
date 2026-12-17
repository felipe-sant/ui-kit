import { findBlockEnd } from "./findBlockEnd.ts"
import { findRules } from "./findRules.ts"

export type ElementState = {
    classes: string[]
    attributes: Record<string, string>
    states: string[]
}

type Specificity = [number, number]

const MEDIA_HEADER = "@media"

const flattenMedia = (css: string, activeQueries: string[]): string => {
    let result = ""
    let index = 0

    while (index < css.length) {
        const mediaStart = css.indexOf(MEDIA_HEADER, index)
        if (mediaStart === -1) {
            result += css.slice(index)
            break
        }
        result += css.slice(index, mediaStart)
        const openingBrace = css.indexOf("{", mediaStart)
        const blockEnd = findBlockEnd(css, openingBrace)
        const query = css.slice(mediaStart + MEDIA_HEADER.length, openingBrace).trim()
        if (activeQueries.includes(query)) {
            result += flattenMedia(css.slice(openingBrace + 1, blockEnd), activeQueries)
        }
        index = blockEnd + 1
    }

    return result
}

const splitSimpleSelectors = (compound: string): string[] => {
    const parts: string[] = []
    let current = ""
    let depth = 0

    for (const character of compound) {
        if (depth === 0 && /[.:[]/.test(character) && current !== "" && !current.endsWith(":")) {
            parts.push(current)
            current = ""
        }
        if (character === "(" || character === "[") depth += 1
        if (character === ")" || character === "]") depth -= 1
        current += character
    }

    return current === "" ? parts : [...parts, current]
}

const hasCombinator = (selector: string): boolean => {
    let depth = 0
    for (const character of selector) {
        if (character === "(" || character === "[") depth += 1
        if (character === ")" || character === "]") depth -= 1
        if (depth === 0 && /[\s>+~]/.test(character)) return true
    }
    return false
}

const matchesSimple = (simple: string, element: ElementState): boolean => {
    if (simple.startsWith(".")) return element.classes.includes(simple.slice(1))
    if (simple.startsWith(":not(")) return !matchesSimple(simple.slice(5, -1), element)
    if (simple.startsWith(":")) return element.states.includes(simple)
    const attribute = simple.match(/^\[([\w-]+)(?:="([^"]*)")?\]$/)
    if (attribute) {
        const [, name = "", value] = attribute
        return value === undefined ? name in element.attributes : element.attributes[name] === value
    }
    return false
}

const matches = (selector: string, element: ElementState): boolean =>
    !hasCombinator(selector) && splitSimpleSelectors(selector).every((simple) => matchesSimple(simple, element))

const specificityOfSimple = (simple: string): Specificity => {
    if (simple.startsWith(":not(")) return specificityOfSimple(simple.slice(5, -1))
    return [0, 1]
}

const specificityOf = (selector: string): Specificity =>
    splitSimpleSelectors(selector).reduce<Specificity>((total, simple) => {
        const [ids, others] = specificityOfSimple(simple)
        return [total[0] + ids, total[1] + others]
    }, [0, 0])

const declarationValue = (declarations: string, property: string): string | undefined => {
    const values = [...declarations.replace(/\s+/g, " ").matchAll(/(?:^|;)\s*([\w-]+)\s*:\s*([^;]+)/g)]
    const exact = values.filter((match) => match[1] === property).map((match) => (match[2] ?? "").trim())
    if (exact.length > 0) return exact[exact.length - 1]
    if (property.startsWith("padding-")) {
        const shorthand = values.filter((match) => match[1] === "padding").map((match) => (match[2] ?? "").trim())
        const latest = shorthand[shorthand.length - 1]
        return latest === undefined ? undefined : paddingSide(latest, property)
    }
    return undefined
}

const splitTopLevelWords = (value: string): string[] => {
    const words: string[] = []
    let current = ""
    let depth = 0

    for (const character of value) {
        if (character === "(") depth += 1
        if (character === ")") depth -= 1
        if (depth === 0 && character === " ") {
            if (current !== "") words.push(current)
            current = ""
        } else {
            current += character
        }
    }

    return current === "" ? words : [...words, current]
}

const paddingSide = (shorthand: string, property: string): string | undefined => {
    const [first, second] = splitTopLevelWords(shorthand)
    const vertical = property === "padding-top" || property === "padding-bottom"
    return vertical ? first : (second ?? first)
}

export const effectiveValue = (
    css: string,
    element: ElementState,
    property: string,
    activeQueries: string[] = []
): string | undefined => {
    const rules = findRules(flattenMedia(css, activeQueries))
    let winner: { specificity: Specificity; order: number; value: string } | undefined

    rules.forEach((rule, order) => {
        const value = declarationValue(rule.declarations, property)
        if (value === undefined) return
        rule.selectors
            .filter((selector) => matches(selector, element))
            .forEach((selector) => {
                const specificity = specificityOf(selector)
                const beats =
                    !winner ||
                    specificity[0] > winner.specificity[0] ||
                    (specificity[0] === winner.specificity[0] &&
                        (specificity[1] > winner.specificity[1] ||
                            (specificity[1] === winner.specificity[1] && order >= winner.order)))
                if (beats) winner = { specificity, order, value }
            })
    })

    return winner?.value
}
