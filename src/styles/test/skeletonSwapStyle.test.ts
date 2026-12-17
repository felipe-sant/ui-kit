import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

const declarationsOf = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

const keyframesOf = (name: string): string => css.match(new RegExp(`@keyframes\\s+${name}\\s*\\{[^@]*?\\n\\}`))?.[0] ?? ""

describe("visual da troca do SkeletonSwap", () => {
    it("a troca dura o token dur-fast com a curva padrão", () => {
        const declarations = declarationsOf(cssOutsideMedia, ".uk-skeleton-swap--error,.uk-skeleton-swap--ready")

        assert.match(declarations, /animation:\s*uk-appear\s+var\(--dur-fast\)\s+var\(--ease\)/)
    })

    it("o esmaecimento anima só a opacidade", () => {
        const keyframes = keyframesOf("uk-appear")

        assert.match(keyframes, /opacity:\s*0/)
        assert.match(keyframes, /opacity:\s*1/)
        assert.doesNotMatch(keyframes, /transform|top|left|translate|scale/)
    })

    it("o esqueleto não anima ao entrar e nenhuma regra o põe por cima dos dados", () => {
        const swapRules = findRules(css).filter((rule) => rule.selectors.some((selector) => selector.includes("uk-skeleton-swap")))

        assert.ok(swapRules.length > 0)
        for (const rule of swapRules) {
            assert.doesNotMatch(rule.declarations, /position:\s*(absolute|fixed)|z-index|inset|top:|left:/)
        }
        assert.equal(swapRules.some((rule) => rule.selectors.some((selector) => selector.includes("--loading") && !selector.includes("data"))), false)
    })

    it("com movimento reduzido do sistema, sem atributo na página, a troca é imediata", () => {
        const block = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{[^@]*?:root:not\(\[data-motion\]\) \.uk-skeleton-swap[^@]*?\n\}/)?.[0] ?? ""

        assert.match(block, /:root:not\(\[data-motion\]\) \.uk-skeleton-swap\s*\{[^}]*animation:\s*none/)
    })

    it("com movimento reduzido da página, a troca é imediata", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-skeleton-swap\s*\{[^}]*animation:\s*none/)
    })

    it("a regra do sistema fica só dentro do @media de movimento reduzido", () => {
        assert.doesNotMatch(cssOutsideMedia, /:root:not\(\[data-motion\]\) \.uk-skeleton-swap/)
    })
})
