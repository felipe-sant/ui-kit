import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const fullCss = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const css = removeMediaBlocks(fullCss)
const forcedColorsCss = extractMediaBlocks(fullCss, "(forced-colors: active)")

const declarationsOf = (selector: string, source: string = css): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.includes(selector))
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("uk-fallback-image", () => {
    it("a imagem ocupa a largura disponível, sem rolagem lateral", () => {
        const declarations = declarationsOf(".uk-fallback-image")

        assert.match(declarations, /display:\s*block/)
        assert.match(declarations, /width:\s*100%/)
        assert.match(declarations, /max-width:\s*100%/)
        assert.match(declarations, /height:\s*auto/)
    })

    it("a reserva é um bloco liso na cor de reserva do kit, na largura disponível e na proporção de mídia", () => {
        const declarations = declarationsOf(".uk-fallback-image__placeholder")

        assert.match(declarations, /display:\s*block/)
        assert.match(declarations, /width:\s*100%/)
        assert.match(declarations, /max-width:\s*100%/)
        assert.match(declarations, /background-color:\s*var\(--bg-placeholder\)/)
        assert.match(declarations, /aspect-ratio:\s*var\(--ratio-media\)/)
    })

    it("a reserva tem o raio do kit", () => {
        assert.match(declarationsOf(".uk-fallback-image__placeholder"), /border-radius:\s*var\(--radius\)/)
    })

    it("no alto contraste a reserva usa Canvas e borda de 1px em CanvasText", () => {
        const declarations = declarationsOf(".uk-fallback-image__placeholder", forcedColorsCss)

        assert.match(declarations, /background-color:\s*Canvas/)
        assert.match(declarations, /border:\s*var\(--border-width\) solid CanvasText/)
    })
})
