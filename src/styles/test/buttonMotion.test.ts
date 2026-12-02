import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

describe("movimento do Button no components.css", () => {
    it("tira as transições quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-button\s*\{\s*transition:\s*none/
        )
    })

    it("não encolhe ao clicar quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-button:active[^{]*\{\s*transform:\s*none/
        )
    })

    it("tira as transições quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-button\s*\{\s*transition:\s*none/)
    })

    it("não encolhe ao clicar quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-button:active[^{]*\{\s*transform:\s*none/)
    })
})

describe("estilo do Button no components.css", () => {
    const hoverRule = /\.uk-button--primary:hover[^{]*\{([^}]*)\}/

    it("o hover do principal é o degradê de 180 graus dos dois tokens de hover, sem filtro de brilho", () => {
        const declarations = css.match(hoverRule)?.[1] ?? ""

        assert.match(declarations, /linear-gradient\(180deg,\s*var\(--brand-hover-start\),\s*var\(--brand-hover-end\)\)/)
        assert.doesNotMatch(css, /filter:\s*brightness/)
    })

    it("o principal usa o degradê de 180 graus da marca e o texto em brand-ink", () => {
        const base = css.match(/\.uk-button--primary\s*\{([^}]*)\}/)?.[1] ?? ""

        assert.match(base, /linear-gradient\(180deg,\s*var\(--brand-primary\),\s*var\(--brand-variant\)\)/)
        assert.match(base, /color:\s*var\(--brand-ink\)/)
    })

    it("tem altura mínima de toque e contorno de foco próprio", () => {
        assert.match(css, /\.uk-button\s*\{[^}]*min-height:\s*var\(--hit-min\)/)
        assert.match(css, /\.uk-button:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--focus-ring\)[^}]*outline-offset:\s*2px/)
    })
})

describe("via do sistema do movimento reduzido do Button", () => {
    it("a regra sem atributo na página fica só dentro do @media de movimento reduzido", () => {
        assert.doesNotMatch(cssOutsideMedia, /:root:not\(\[data-motion\]\) \.uk-button/)
    })
})

describe("hover do Button ghost no components.css", () => {
    const hoverBlocks = extractMediaBlocks(css, "(hover: hover)")
    const availableOnly = [":not(:disabled)", ':not([aria-disabled="true"])']

    it("todo hover do ghost só se aplica a um botão disponível e só onde há ponteiro", () => {
        const ghostRules = findRules(hoverBlocks).filter((rule) => rule.selectors.some((selector) => selector.includes(".uk-button--ghost:hover")))

        assert.ok(ghostRules.length > 0)
        for (const selector of ghostRules.flatMap((rule) => rule.selectors).filter((candidate) => candidate.includes(".uk-button--ghost:hover"))) {
            for (const exclusion of availableOnly) {
                assert.ok(selector.includes(exclusion), `${selector} sem ${exclusion}`)
            }
        }
        assert.ok(ghostRules.some((rule) => /color:\s*var\(--text-strong\)/.test(rule.declarations)))
        assert.doesNotMatch(cssOutsideMedia, /\.uk-button--ghost:hover/)
    })
})
