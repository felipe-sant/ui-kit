import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")

const declarationsOf = (selector: string): string => {
    const rule = findRules(css).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("visual da Section", () => {
    it("o contêiner da seção tem a largura máxima do token container-max, centralizado e com o respiro da página", () => {
        const declarations = declarationsOf(".uk-section")

        assert.match(declarations, /max-width:\s*var\(--container-max\)/)
        assert.match(declarations, /margin-inline:\s*auto/)
        assert.match(declarations, /padding-inline:\s*var\(--pad-page\)/)
    })

    it("duas seções seguidas ficam separadas pelo token space-12", () => {
        assert.match(declarationsOf(".uk-section + .uk-section"), /margin-top:\s*var\(--space-12\)/)
    })

    it("o título usa a fonte de títulos, a cor forte, sem margem própria, e quebra palavra longa", () => {
        const declarations = declarationsOf(".uk-section__title")

        assert.match(declarations, /font-family:\s*var\(--font-heading\)/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
        assert.match(declarations, /margin:\s*0/)
        assert.match(declarations, /overflow-wrap:\s*anywhere/)
    })

    it("o título de nível 2 usa o tamanho e a altura de linha do token h2", () => {
        const declarations = declarationsOf(".uk-section__title")

        assert.match(declarations, /font-size:\s*var\(--font-size-h2\)/)
        assert.match(declarations, /line-height:\s*var\(--line-height-h2\)/)
    })

    it("o título de nível 3 usa os tokens h3", () => {
        const declarations = declarationsOf("h3.uk-section__title")

        assert.match(declarations, /font-size:\s*var\(--font-size-h3\)/)
        assert.match(declarations, /line-height:\s*var\(--line-height-h3\)/)
    })

    it("os títulos de nível 4, 5 e 6 usam os tokens h4", () => {
        const declarations = declarationsOf("h4.uk-section__title,h5.uk-section__title,h6.uk-section__title")

        assert.match(declarations, /font-size:\s*var\(--font-size-h4\)/)
        assert.match(declarations, /line-height:\s*var\(--line-height-h4\)/)
    })

    it("o espaço entre o título e o que vem depois é o token space-6", () => {
        assert.match(declarationsOf(".uk-section__title + *"), /margin-top:\s*var\(--space-6\)/)
        assert.match(declarationsOf(".uk-section__hint + *"), /margin-top:\s*var\(--space-6\)/)
    })

    it("a dica fica colada ao título, em tamanho menor e na cor do texto", () => {
        assert.match(declarationsOf(".uk-section__title + .uk-section__hint"), /margin-top:\s*var\(--space-2\)/)

        const declarations = declarationsOf(".uk-section__hint")

        assert.match(declarations, /font-size:\s*var\(--font-size-body-sm\)/)
        assert.match(declarations, /color:\s*var\(--text-body\)/)
        assert.match(declarations, /overflow-wrap:\s*anywhere/)
    })

    it("o título focado por código mostra o anel de foco do kit, só por teclado", () => {
        const declarations = declarationsOf(".uk-section__title:focus-visible")

        assert.match(declarations, /outline:\s*var\(--border-width-active\)\s+solid\s+var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
        assert.equal(findRules(css).some((rule) => rule.selectors.some((selector) => selector === ".uk-section__title:focus")), false)
    })

    it("não usa cor solta", () => {
        const sectionCss = [...css.matchAll(/[^{}]*\.uk-section[^{}]*\{[^}]*\}/g)].map((match) => match[0]).join("\n")

        assert.doesNotMatch(sectionCss, /#[0-9a-f]{3,8}\b|rgb|hsl/i)
    })
})
