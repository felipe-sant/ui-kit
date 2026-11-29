import type TokenGroup from "./TokenGroup.ts"

const PREFIX_SEPARATOR = "-"

const prefixOf = (name: string): string => name.split(PREFIX_SEPARATOR)[0] ?? name

const groupTokensByPrefix = <Token extends { name: string }>(tokens: Token[]): TokenGroup<Token>[] => {
    const groupsByPrefix = new Map<string, TokenGroup<Token>>()

    for (const token of tokens) {
        const prefix = prefixOf(token.name)
        const group = groupsByPrefix.get(prefix) ?? { prefix, tokens: [] }
        group.tokens.push(token)
        groupsByPrefix.set(prefix, group)
    }

    return [...groupsByPrefix.values()]
}

export default groupTokensByPrefix
