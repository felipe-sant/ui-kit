import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

const declarationsOf = (selector: string): string => {
    const rules = findRules(css).filter((candidate) => candidate.selectors.includes(selector))
    assert.ok(rules.length > 0, `regra ${selector} não encontrada`)
    return rules.map((rule) => rule.declarations).join(";")
}

describe("visual da ampliação de imagem no components.css", () => {
    it("o fundo escurecido cobre a tela, acima do resto da página", () => {
        const declarations = declarationsOf(".uk-lightbox")

        assert.match(declarations, /position:\s*fixed/)
        assert.match(declarations, /inset:\s*0/)
        assert.match(declarations, /z-index:\s*\d+/)
        assert.match(declarations, /background-color:\s*var\(--overlay\)/)
    })

    it("a área da ampliação ocupa a tela e centraliza a imagem", () => {
        const declarations = declarationsOf(".uk-lightbox__content")

        assert.match(declarations, /position:\s*absolute/)
        assert.match(declarations, /inset:\s*0/)
        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /align-items:\s*center/)
        assert.match(declarations, /justify-content:\s*center/)
    })

    it("a imagem ampliada fica inteira, sem corte, até 90% da altura", () => {
        const declarations = declarationsOf(".uk-lightbox__image")

        assert.match(declarations, /object-fit:\s*contain/)
        assert.match(declarations, /max-height:\s*90vh/)
    })

    it("a imagem não passa da largura da tela", () => {
        assert.match(declarationsOf(".uk-lightbox__image"), /max-width:\s*100%/)
    })

    it("os botões de fechar, anterior e próxima ficam sobre o fundo com o fundo elevado e sem regra nova de tamanho", () => {
        for (const selector of [".uk-lightbox__close", ".uk-lightbox__previous", ".uk-lightbox__next"]) {
            const declarations = declarationsOf(selector)

            assert.match(declarations, /position:\s*absolute/, selector)
            assert.match(declarations, /background-color:\s*var\(--bg-raised\)/, selector)
            assert.doesNotMatch(declarations, /(^|[\s;])(width|height):/, selector)
        }
    })

    it("o botão de fechar fica no canto superior direito", () => {
        const declarations = declarationsOf(".uk-lightbox__close")

        assert.match(declarations, /top:\s*var\(--space-2\)/)
        assert.match(declarations, /right:\s*var\(--space-2\)/)
    })

    it("anterior e próxima ficam nas laterais, no meio da altura", () => {
        const previous = declarationsOf(".uk-lightbox__previous")
        const next = declarationsOf(".uk-lightbox__next")

        assert.match(previous, /left:\s*var\(--space-2\)/)
        assert.match(next, /right:\s*var\(--space-2\)/)
        for (const declarations of [previous, next]) {
            assert.match(declarations, /top:\s*calc\(50% - var\(--hit-min\) \/ 2\)/)
        }
    })

    it("o contador fica embaixo, em texto de corpo sobre faixa de fundo elevado", () => {
        const declarations = declarationsOf(".uk-lightbox__counter")

        assert.match(declarations, /color:\s*var\(--text-body\)/)
        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
    })

    it("a legenda é legível sobre o fundo elevado", () => {
        const declarations = declarationsOf(".uk-lightbox__caption")

        assert.match(declarations, /color:\s*var\(--text-body\)/)
        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
    })

    it("não usa cor solta em nenhuma regra da ampliação", () => {
        const rules = findRules(css).filter((candidate) => candidate.selectors.some((selector) => selector.startsWith(".uk-lightbox")))

        assert.ok(rules.length >= 8)
        for (const rule of rules) {
            assert.doesNotMatch(rule.declarations, /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/, rule.selectors.join())
        }
    })

    it("abrir usa a duração rápida e a curva dos tokens", () => {
        assert.match(declarationsOf(".uk-lightbox"), /animation:\s*uk-appear var\(--dur-fast\) var\(--ease\)/)
    })

    it("não anima quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-lightbox\s*\{\s*animation:\s*none/
        )
    })

    it("não anima quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-lightbox\s*\{\s*animation:\s*none/)
    })
})
