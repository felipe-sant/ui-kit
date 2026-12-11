import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import { hasExclusionsOnHover } from "./availableHover.ts"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")

const declarationsOf = (selector: string): string => {
    const rule = findRules(css).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("DropdownMenu no components.css", () => {
    it("cada opção tem a altura mínima do alvo de toque", () => {
        assert.match(declarationsOf(".uk-dropdown-menu__item"), /min-height:\s*var\(--hit-min\)/)
    })
})

const cssOutsideMedia = removeMediaBlocks(css)
const hoverBlocks = extractMediaBlocks(css, "(hover: hover)")

describe("visual do DropdownMenu no components.css", () => {
    it("o menu fica ancorado no próprio lugar, sem ocupar a linha inteira", () => {
        const declarations = declarationsOf(".uk-dropdown-menu")

        assert.match(declarations, /position:\s*relative/)
        assert.match(declarations, /display:\s*inline-block/)
    })

    it("o painel abre abaixo do botão com fundo elevado, borda sutil, cantos e sombra do modal", () => {
        const declarations = declarationsOf(".uk-dropdown-menu__list")

        assert.match(declarations, /position:\s*absolute/)
        assert.match(declarations, /top:\s*100%/)
        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--border-subtle\)/)
        assert.match(declarations, /border-radius:\s*var\(--radius\)/)
        assert.match(declarations, /box-shadow:\s*var\(--shadow-modal\)/)
    })

    it("o painel cabe na largura do celular", () => {
        assert.match(declarationsOf(".uk-dropdown-menu__list"), /max-width:\s*calc\(100vw - 2 \* var\(--space-4\)\)/)
    })

    it("o painel fechado continua escondido", () => {
        assert.match(declarationsOf(".uk-dropdown-menu__list[hidden]"), /display:\s*none/)
    })

    it("a opção usa o texto de corpo, ocupa a largura e mostra o anel de foco", () => {
        const declarations = declarationsOf(".uk-dropdown-menu__item")

        assert.match(declarations, /color:\s*var\(--text-body\)/)
        assert.match(declarations, /width:\s*100%/)
        assert.match(declarationsOf(".uk-dropdown-menu__item:focus-visible"), /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
    })

    it("o hover da opção usa o fundo de espaço reservado só onde há ponteiro", () => {
        const hoverRules = findRules(hoverBlocks).filter((rule) => rule.selectors.some((selector) => selector.includes(".uk-dropdown-menu__item:hover")))

        assert.ok(hoverRules.length > 0)
        assert.ok(hoverRules.some((rule) => /background-color:\s*var\(--bg-placeholder\)/.test(rule.declarations)))
        for (const rule of hoverRules) {
            for (const selector of rule.selectors) {
                assert.ok(hasExclusionsOnHover(selector, ".uk-dropdown-menu__item"), selector)
            }
        }
        assert.doesNotMatch(cssOutsideMedia, /\.uk-dropdown-menu__item:hover/)
    })

    it("não usa cor solta em nenhuma regra do menu", () => {
        const rules = findRules(css).filter((rule) => rule.selectors.some((selector) => selector.startsWith(".uk-dropdown-menu")))

        assert.ok(rules.length >= 5)
        for (const rule of rules) {
            assert.doesNotMatch(rule.declarations, /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/, rule.selectors.join())
        }
    })

    it("abrir usa a duração rápida e a curva dos tokens", () => {
        assert.match(declarationsOf(".uk-dropdown-menu__list"), /animation:\s*uk-appear var\(--dur-fast\) var\(--ease\)/)
    })

    it("não anima quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-dropdown-menu__list\s*\{\s*animation:\s*none/
        )
    })

    it("não anima quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-dropdown-menu__list\s*\{\s*animation:\s*none/)
    })
})
