import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { hasExclusionsOnHover } from "./availableHover.ts"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

describe("movimento do IconButton no components.css", () => {
    it("tira as transições quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-icon-button\s*\{\s*transition:\s*none/
        )
    })

    it("não encolhe ao clicar quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-icon-button:active[^{]*\{\s*transform:\s*none/
        )
    })

    it("tira as transições quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-icon-button\s*\{\s*transition:\s*none/)
    })

    it("não encolhe ao clicar quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-icon-button:active[^{]*\{\s*transform:\s*none/)
    })
})

describe("estilo do IconButton no components.css", () => {
    it("tem a área mínima de toque e contorno de foco próprio", () => {
        assert.match(css, /\.uk-icon-button\s*\{[^}]*width:\s*var\(--hit-min\)[^}]*height:\s*var\(--hit-min\)/)
        assert.match(css, /\.uk-icon-button:focus-visible\s*\{[^}]*outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)[^}]*outline-offset:\s*var\(--focus-offset\)/)
    })
})

describe("via do sistema do movimento reduzido do IconButton", () => {
    it("a regra sem atributo na página fica só dentro do @media de movimento reduzido", () => {
        assert.doesNotMatch(cssOutsideMedia, /:root:not\(\[data-motion\]\) \.uk-icon-button/)
    })
})

describe("estados do IconButton no components.css", () => {
    const hoverBlocks = extractMediaBlocks(css, "(hover: hover)")
    it("todo hover só se aplica a um botão que está disponível, e só onde há ponteiro", () => {
        const hoverSelectors = findRules(hoverBlocks).flatMap((rule) => rule.selectors).filter((selector) => selector.includes(".uk-icon-button:hover"))

        assert.ok(hoverSelectors.length > 0)
        for (const selector of hoverSelectors) {
            assert.ok(hasExclusionsOnHover(selector, ".uk-icon-button:hover"), `${selector} sem as exclusões de desabilitado no mesmo elemento do hover`)
        }
        assert.doesNotMatch(cssOutsideMedia, /\.uk-icon-button:hover/)
    })

    it("o hover usa o fundo de destaque", () => {
        const hoverRules = findRules(hoverBlocks).filter((rule) => rule.selectors.some((selector) => selector.includes(".uk-icon-button:hover")))

        assert.ok(hoverRules.some((rule) => /background-color:\s*var\(--bg-highlight\)/.test(rule.declarations)))
    })

    const disabledSelectors = {
        "o atributo disabled": ".uk-icon-button:disabled",
        "o atributo aria-disabled": '.uk-icon-button[aria-disabled="true"]'
    }

    for (const [description, selector] of Object.entries(disabledSelectors)) {
        it(`desabilitado por ${description} fica com metade da opacidade e cursor de não permitido`, () => {
            const declarations = findRules(css)
                .filter((rule) => rule.selectors.includes(selector))
                .map((rule) => rule.declarations)
                .join(";")
            const opacities = [...declarations.matchAll(/(?:^|[;\s])opacity:\s*([^;]+)/g)].map((match) => (match[1] ?? "").trim())

            assert.equal(opacities.at(-1), "0.5")
            assert.match(declarations, /cursor:\s*not-allowed/)
        })
    }
})
