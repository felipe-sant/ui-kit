import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

const declarationsOf = (selector: string): string => {
    const rule = findRules(css).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("visual do diálogo no components.css", () => {
    it("a caixa usa a sombra do modal e o fundo elevado", () => {
        const declarations = declarationsOf(".uk-modal__box")

        assert.match(declarations, /box-shadow:\s*var\(--shadow-modal\)/)
        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
    })

    it("a caixa tem borda sutil, cantos e espaço interno dos tokens", () => {
        const declarations = declarationsOf(".uk-modal__box")

        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--border-subtle\)/)
        assert.match(declarations, /border-radius:\s*var\(--radius\)/)
        assert.match(declarations, /padding:\s*var\(--space-6\)/)
    })

    it("a largura da caixa é no máximo 32rem e deixa o espaço de cada lado no celular", () => {
        assert.match(declarationsOf(".uk-modal__box"), /width:\s*min\(32rem,\s*100% - 2 \* var\(--space-4\)\)/)
    })

    it("a caixa tem altura limitada à tela e rola por dentro", () => {
        const declarations = declarationsOf(".uk-modal__box")

        assert.match(declarations, /max-height:\s*calc\(100% - 2 \* var\(--space-4\)\)/)
        assert.match(declarations, /overflow-y:\s*auto/)
        assert.match(declarations, /overscroll-behavior:\s*contain/)
    })

    it("o fundo escurecido cobre a tela e centraliza a caixa", () => {
        const declarations = declarationsOf(".uk-modal")

        assert.match(declarations, /position:\s*fixed/)
        assert.match(declarations, /inset:\s*0/)
        assert.match(declarations, /background-color:\s*var\(--overlay\)/)
        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /align-items:\s*center/)
        assert.match(declarations, /justify-content:\s*center/)
    })

    it("o título usa a fonte de títulos com o tamanho e a altura de linha do h3", () => {
        const declarations = declarationsOf(".uk-modal__title")

        assert.match(declarations, /font-family:\s*var\(--font-heading\)/)
        assert.match(declarations, /font-size:\s*var\(--font-size-h3\)/)
        assert.match(declarations, /line-height:\s*var\(--line-height-h3\)/)
    })

    it("o botão de fechar fica no canto superior direito sem regra nova de tamanho", () => {
        const declarations = declarationsOf(".uk-modal__close")

        assert.match(declarations, /position:\s*absolute/)
        assert.match(declarations, /top:\s*var\(--space-2\)/)
        assert.match(declarations, /right:\s*var\(--space-2\)/)
        assert.doesNotMatch(declarations, /width|height/)
    })

    it("o título deixa espaço para o botão de fechar", () => {
        assert.match(declarationsOf(".uk-modal__title"), /padding-inline-end:\s*var\(--hit-min\)/)
    })

    it("não usa cor solta em nenhuma regra do diálogo", () => {
        const modalRules = findRules(css).filter((candidate) => candidate.selectors.some((selector) => selector.startsWith(".uk-modal")))

        assert.ok(modalRules.length >= 6)
        for (const rule of modalRules) {
            assert.doesNotMatch(rule.declarations, /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/, rule.selectors.join())
        }
    })

    it("o fundo fica acima do resto da página", () => {
        assert.match(declarationsOf(".uk-modal"), /z-index:\s*\d+/)
    })

    it("abrir usa a duração rápida e a curva dos tokens", () => {
        assert.match(declarationsOf(".uk-modal"), /animation:\s*uk-appear var\(--dur-fast\) var\(--ease\)/)
        assert.match(css, /@keyframes uk-appear\s*\{[^}]*from\s*\{[^}]*opacity:\s*0[^}]*\}[^}]*to\s*\{[^}]*opacity:\s*1/)
    })

    it("não anima quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-modal\s*\{\s*animation:\s*none/
        )
    })

    it("não anima quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-modal\s*\{\s*animation:\s*none/)
    })
})
