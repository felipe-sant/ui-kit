import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

const escapeForPattern = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const findRule = (selector: string): string | undefined =>
    css.match(new RegExp(`${escapeForPattern(selector)}\\s*\\{([^}]*)\\}`))?.[1]

describe("movimento do Skeleton", () => {
    it("o brilho corre em ciclos da duração do token de brilho, em ritmo constante e infinito", () => {
        const rule = findRule(".uk-skeleton")

        assert.match(rule ?? "", /animation:\s*uk-shimmer\s+var\(--dur-shimmer\)\s+linear\s+infinite/)
    })

    it("a animação uk-shimmer existe", () => {
        assert.match(css, /@keyframes\s+uk-shimmer\s*\{/)
    })

    it("o brilho para com movimento reduzido do sistema quando a página não escolheu outro modo", () => {
        const rule = findRule(":root:not([data-motion]) .uk-skeleton")

        assert.match(rule ?? "", /animation:\s*none/)
        assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-skeleton/)
    })

    it("o brilho para quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-skeleton\s*\{[^}]*animation:\s*none/)
    })

    it("a base e o brilho usam os tokens skeleton-base e skeleton-sheen", () => {
        const rule = findRule(".uk-skeleton")

        assert.match(rule ?? "", /var\(--skeleton-base\)/)
        assert.match(rule ?? "", /var\(--skeleton-sheen\)/)
    })
})

describe("via do sistema do movimento reduzido do Skeleton", () => {
    it("a regra sem atributo na página fica só dentro do @media de movimento reduzido", () => {
        assert.doesNotMatch(cssOutsideMedia, /:root:not\(\[data-motion\]\) \.uk-skeleton/)
    })
})
