import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)
const forcedColorsCss = extractMediaBlocks(css, "(forced-colors: active)")

const declarationsOf = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("visual do StateCard", () => {
    it("o cartão tem fundo elevado, borda sutil, raio, espaço interno do cartão, e cabe em 100% da largura até a medida", () => {
        const declarations = declarationsOf(cssOutsideMedia, ".uk-state-card")

        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
        assert.match(declarations, /border:\s*var\(--border-width\)\s+solid\s+var\(--border-subtle\)/)
        assert.match(declarations, /border-radius:\s*var\(--radius\)/)
        assert.match(declarations, /padding:\s*var\(--pad-card\)/)
        assert.match(declarations, /width:\s*min\(100%,\s*var\(--measure\)\)/)
    })

    it("o conteúdo é centralizado, com o espaço space-4 entre as partes", () => {
        const declarations = declarationsOf(cssOutsideMedia, ".uk-state-card")

        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /flex-direction:\s*column/)
        assert.match(declarations, /align-items:\s*center/)
        assert.match(declarations, /text-align:\s*center/)
        assert.match(declarations, /gap:\s*var\(--space-4\)/)
    })

    it("o ícone tem 2rem, na cor text-weak", () => {
        assert.match(declarationsOf(cssOutsideMedia, ".uk-state-card__icon"), /color:\s*var\(--text-weak\)/)

        const declarations = declarationsOf(cssOutsideMedia, ".uk-state-card__icon .uk-icon")

        assert.match(declarations, /width:\s*2rem/)
        assert.match(declarations, /height:\s*2rem/)
    })

    it("o texto principal usa body-lg em text-strong e o apoio usa body-sm em text-body, os dois quebrando palavra longa", () => {
        const title = declarationsOf(cssOutsideMedia, ".uk-state-card__title")
        const description = declarationsOf(cssOutsideMedia, ".uk-state-card__description")

        assert.match(title, /font-size:\s*var\(--font-size-body-lg\)/)
        assert.match(title, /color:\s*var\(--text-strong\)/)
        assert.match(title, /overflow-wrap:\s*anywhere/)
        assert.match(description, /font-size:\s*var\(--font-size-body-sm\)/)
        assert.match(description, /color:\s*var\(--text-body\)/)
        assert.match(description, /overflow-wrap:\s*anywhere/)
    })

    it("o StateCard de erro usa o fundo danger-surface e a borda danger-ink, com o ícone em danger-ink", () => {
        const declarations = declarationsOf(cssOutsideMedia, ".uk-state-card--error")

        assert.match(declarations, /background-color:\s*var\(--danger-surface\)/)
        assert.match(declarations, /border-color:\s*var\(--danger-ink\)/)
        assert.match(declarationsOf(cssOutsideMedia, ".uk-state-card--error .uk-state-card__icon"), /color:\s*var\(--danger-ink\)/)
    })

    it("o estado vazio tem borda tracejada em border-control e fundo transparente", () => {
        const declarations = declarationsOf(cssOutsideMedia, ".uk-state-card--empty")

        assert.match(declarations, /border-style:\s*dashed/)
        assert.match(declarations, /border-color:\s*var\(--border-control\)/)
        assert.match(declarations, /background-color:\s*transparent/)
    })

    it("a informação usa o neutro padrão, sem regra própria", () => {
        assert.equal(findRules(css).some((rule) => rule.selectors.some((selector) => selector.includes("uk-state-card--info"))), false)
    })

    it("nas cores forçadas, a borda e o texto usam CanvasText nos três estados", () => {
        assert.match(declarationsOf(forcedColorsCss, ".uk-state-card"), /border-color:\s*CanvasText/)
        assert.match(declarationsOf(forcedColorsCss, ".uk-state-card"), /color:\s*CanvasText/)
        assert.match(declarationsOf(forcedColorsCss, ".uk-state-card__title,.uk-state-card__description,.uk-state-card__icon"), /color:\s*CanvasText/)
    })

    it("nas cores forçadas, o tracejado do vazio e o ícone do erro continuam", () => {
        const overrides = findRules(forcedColorsCss)
            .filter((rule) => rule.selectors.some((selector) => selector.includes("uk-state-card")))
            .map((rule) => rule.declarations)
            .join("\n")

        assert.doesNotMatch(overrides, /border-style|display:\s*none/)
    })

    it("não usa cor solta", () => {
        const cardCss = [...css.matchAll(/[^{}]*\.uk-state-card[^{}]*\{[^}]*\}/g)].map((match) => match[0]).join("\n")

        assert.doesNotMatch(cardCss, /#[0-9a-f]{3,8}\b|rgb|hsl/i)
    })
})
