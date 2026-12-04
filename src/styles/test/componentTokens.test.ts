import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const catalogCss = readFileSync(join(import.meta.dirname, "..", "..", "catalog", "catalog.css"), "utf8")

const declarationsOf = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("componentes usam os tokens", () => {
    it("as transições do Button usam a duração rápida e a curva dos tokens", () => {
        const declarations = declarationsOf(css, ".uk-button")

        assert.match(declarations, /transform var\(--dur-fast\) var\(--ease\)/)
        assert.doesNotMatch(declarations, /120ms|cubic-bezier/)
    })

    it("as transições do IconButton usam a duração rápida e a curva dos tokens", () => {
        const declarations = declarationsOf(css, ".uk-icon-button")

        assert.match(declarations, /transform var\(--dur-fast\) var\(--ease\)/)
        assert.doesNotMatch(declarations, /120ms|cubic-bezier/)
    })

    it("o clique encolhe pela escala do token", () => {
        assert.match(declarationsOf(css, ".uk-button:active:not(:disabled):not([aria-disabled=\"true\"])"), /scale\(var\(--press-scale\)\)/)
        assert.match(declarationsOf(css, ".uk-icon-button:active:not(:disabled):not([aria-disabled=\"true\"])"), /scale\(var\(--press-scale\)\)/)
        assert.doesNotMatch(css, /scale\(0\.97\)/)
    })

    it("as bordas de 1px usam o token de borda", () => {
        for (const selector of [".uk-chip", ".uk-button", ".uk-icon-button", ".uk-text-field__control"]) {
            assert.match(declarationsOf(css, selector), /border:\s*var\(--border-width\) solid/, selector)
        }
    })

    it("o anel de foco do campo de texto usa a borda ativa e o afastamento do foco", () => {
        const declarations = declarationsOf(css, ".uk-text-field__control:focus-visible")

        assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("a mídia do Skeleton usa a proporção do token", () => {
        assert.match(declarationsOf(css, ".uk-skeleton--media"), /aspect-ratio:\s*var\(--ratio-media\)/)
    })

    it("o rótulo do campo usa o peso e o espaçamento de letras do rótulo", () => {
        const declarations = declarationsOf(css, ".uk-text-field__label")

        assert.match(declarations, /font-weight:\s*var\(--font-weight-label\)/)
        assert.match(declarations, /letter-spacing:\s*var\(--letter-spacing-label\)/)
    })

    it("a dica e o erro usam a altura de linha da legenda", () => {
        assert.match(
            declarationsOf(css, ".uk-text-field__hint,.uk-text-field__error"),
            /line-height:\s*var\(--line-height-caption\)/
        )
    })

    it("não sobra valor fixo que já tem token nos componentes", () => {
        assert.doesNotMatch(css, /\b120ms\b|\b700ms\b|\b1\.4s\b|cubic-bezier|outline:\s*2px|outline-offset:\s*2px|letter-spacing:\s*0\.08em/)
    })
})

describe("catálogo usa os tokens", () => {
    it("o cartão de ícone usa o token de borda", () => {
        assert.match(declarationsOf(catalogCss, ".catalog-icon"), /border:\s*var\(--border-width\) solid var\(--border-subtle\)/)
    })
})
