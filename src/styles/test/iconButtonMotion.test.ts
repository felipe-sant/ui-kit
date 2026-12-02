import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"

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
        assert.match(css, /\.uk-icon-button:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--focus-ring\)[^}]*outline-offset:\s*2px/)
    })
})

describe("via do sistema do movimento reduzido do IconButton", () => {
    it("a regra sem atributo na página fica só dentro do @media de movimento reduzido", () => {
        assert.doesNotMatch(cssOutsideMedia, /:root:not\(\[data-motion\]\) \.uk-icon-button/)
    })
})

describe("estados do IconButton no components.css", () => {
    const hoverBlocks = extractMediaBlocks(css, "(hover: hover)")

    it("o hover só se aplica a um botão que está disponível, e só onde há ponteiro", () => {
        assert.match(
            hoverBlocks,
            /\.uk-icon-button:hover:not\(:disabled\):not\(\[aria-disabled="true"\]\)\s*\{[^}]*background-color:\s*var\(--bg-highlight\)/
        )
        assert.doesNotMatch(cssOutsideMedia, /\.uk-icon-button:hover/)
    })

    it("desabilitado fica com metade da opacidade e cursor de não permitido", () => {
        assert.match(
            css,
            /\.uk-icon-button:disabled,\s*\.uk-icon-button\[aria-disabled="true"\]\s*\{[^}]*opacity:\s*0\.5[^}]*cursor:\s*not-allowed/
        )
    })
})
