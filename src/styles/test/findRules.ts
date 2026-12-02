export type CssRule = {
    selectors: string[]
    declarations: string
}

export const findRules = (css: string): CssRule[] =>
    [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
        selectors: (match[1] ?? "").split(",").map((selector) => selector.trim()),
        declarations: match[2] ?? ""
    }))
