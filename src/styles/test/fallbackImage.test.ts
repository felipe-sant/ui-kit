import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = removeMediaBlocks(readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8"))

const declarationsOf = (selector: string): string => {
    const rule = findRules(css).find((candidate) => candidate.selectors.includes(selector))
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
})
