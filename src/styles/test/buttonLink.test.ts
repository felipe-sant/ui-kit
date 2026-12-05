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

describe("uk-button-link", () => {
    it("não tem sublinhado, em nenhum estado do link", () => {
        assert.match(declarationsOf(".uk-button-link"), /text-decoration:\s*none/)
        assert.match(declarationsOf(".uk-button-link:hover"), /text-decoration:\s*none/)
    })

    it("herda do botão a área de toque mínima e a quebra de palavra longa", () => {
        const buttonDeclarations = declarationsOf(".uk-button")

        assert.match(buttonDeclarations, /min-height:\s*var\(--hit-min\)/)
        assert.match(buttonDeclarations, /overflow-wrap:\s*anywhere/)
    })
})
