import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

describe("movimento do Spinner no components.css", () => {
    it("gira uma volta na duração do token de giro, em ritmo constante e sem fim", () => {
        assert.match(css, /@keyframes uk-spin\s*\{[^}]*\{[^}]*rotate\(360deg\)/)
        assert.match(css, /\.uk-spinner__arc\s*\{[^}]*animation:\s*uk-spin var\(--dur-spin\) linear infinite/)
    })

    it("para o giro quando o sistema pede menos movimento e a página não escolheu outro modo", () => {
        assert.match(
            css,
            /@media \(prefers-reduced-motion: reduce\)\s*\{[^@]*:root:not\(\[data-motion\]\) \.uk-spinner__arc\s*\{\s*animation:\s*none/
        )
    })

    it("para o giro quando a página marca o movimento reduzido", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-spinner__arc\s*\{\s*animation:\s*none/)
    })

    it("não para o giro fora das duas vias, para o modo escolhido pela página valer sobre o sistema", () => {
        assert.doesNotMatch(css, /(^|\n)\s*\.uk-spinner__arc\s*\{[^}]*animation:\s*none/)
    })
})

describe("via do sistema do movimento reduzido do Spinner", () => {
    it("a regra sem atributo na página fica só dentro do @media de movimento reduzido", () => {
        assert.doesNotMatch(cssOutsideMedia, /:root:not\(\[data-motion\]\) \.uk-spinner__arc/)
    })
})
