import { findRules } from "./findRules.ts"

export type Specificity = [number, number, number]

const ZERO: Specificity = [0, 0, 0]
const WHERE = "where"
const LOGICAL_PSEUDOS = new Set(["not", "is", "has"])

const add = (left: Specificity, right: Specificity): Specificity => [left[0] + right[0], left[1] + right[1], left[2] + right[2]]

export const compareSpecificity = (left: Specificity, right: Specificity): number =>
    left[0] - right[0] || left[1] - right[1] || left[2] - right[2]

const splitTopLevel = (text: string): string[] => {
    const parts: string[] = []
    let depth = 0
    let current = ""
    for (const character of text) {
        if (character === "(" || character === "[") depth += 1
        if (character === ")" || character === "]") depth -= 1
        if (character === "," && depth === 0) {
            parts.push(current)
            current = ""
        } else {
            current += character
        }
    }
    return [...parts, current]
}

const readBalanced = (text: string, openIndex: number): number => {
    let depth = 0
    for (let index = openIndex; index < text.length; index += 1) {
        if (text[index] === "(") depth += 1
        if (text[index] === ")") {
            depth -= 1
            if (depth === 0) return index
        }
    }
    return text.length - 1
}

const identifierLength = (text: string, start: number): number => /^[a-z0-9_-]*/i.exec(text.slice(start))?.[0].length ?? 0

export const specificityOf = (selector: string): Specificity => {
    let result: Specificity = ZERO
    let index = 0

    while (index < selector.length) {
        const character = selector[index] ?? ""
        if (character === "#") {
            result = add(result, [1, 0, 0])
            index += 1 + identifierLength(selector, index + 1)
        } else if (character === ".") {
            result = add(result, [0, 1, 0])
            index += 1 + identifierLength(selector, index + 1)
        } else if (character === "[") {
            result = add(result, [0, 1, 0])
            index = selector.indexOf("]", index) + 1
        } else if (character === ":") {
            const isElement = selector[index + 1] === ":"
            const nameStart = index + (isElement ? 2 : 1)
            const name = /^[a-z-]+/i.exec(selector.slice(nameStart))?.[0] ?? ""
            const afterName = nameStart + name.length
            if (selector[afterName] === "(") {
                const close = readBalanced(selector, afterName)
                const inner = selector.slice(afterName + 1, close)
                if (name === WHERE) {
                    result = add(result, ZERO)
                } else if (LOGICAL_PSEUDOS.has(name)) {
                    const strongest = splitTopLevel(inner).map(specificityOf).sort(compareSpecificity).pop() ?? ZERO
                    result = add(result, strongest)
                } else {
                    result = add(result, [0, 1, 0])
                }
                index = close + 1
            } else {
                result = add(result, isElement ? [0, 0, 1] : [0, 1, 0])
                index = afterName
            }
        } else if (/[a-z]/i.test(character)) {
            const name = /^[a-z0-9-]+/i.exec(selector.slice(index))?.[0] ?? character
            result = add(result, [0, 0, 1])
            index += name.length
        } else {
            index += 1
        }
    }

    return result
}

export const effectiveValue = (css: string, matchingSelectors: string[], property: string): string | undefined => {
    const candidates = findRules(css).flatMap((rule, order) =>
        rule.selectors
            .filter((selector) => matchingSelectors.includes(selector))
            .flatMap((selector) => {
                const declaration = new RegExp(`(?:^|;|\\s)${property}:\\s*([^;]+)`).exec(rule.declarations)
                return declaration?.[1] === undefined ? [] : [{ value: declaration[1].trim(), specificity: specificityOf(selector), order }]
            })
    )
    const winner = candidates.sort((left, right) => compareSpecificity(left.specificity, right.specificity) || left.order - right.order).pop()
    return winner?.value
}
