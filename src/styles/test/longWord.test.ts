import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const rules = findRules(removeMediaBlocks(css))

const declarationsOf = (selector: string): string =>
    rules.find((rule) => rule.selectors.length === 1 && rule.selectors[0] === selector)?.declarations ?? ""

describe("palavra longa sem espaços no components.css", () => {
    it("o botão permite quebrar palavra longa e limita a largura ao espaço em volta", () => {
        const declarations = declarationsOf(".uk-button")

        assert.match(declarations, /overflow-wrap:\s*anywhere/)
        assert.match(declarations, /max-width:\s*100%/)
    })

    it("o chip permite quebrar palavra longa e limita a largura ao espaço em volta", () => {
        const declarations = declarationsOf(".uk-chip")

        assert.match(declarations, /overflow-wrap:\s*anywhere/)
        assert.match(declarations, /max-width:\s*100%/)
    })

    it("o chip curto não encolhe abaixo do próprio texto, e só o chip longo cede espaço na linha", () => {
        assert.match(
            css,
            /@supports\s*\(min-width:\s*calc-size\(max-content,\s*size\)\)\s*\{\s*\.uk-chip\s*\{[^}]*min-width:\s*calc-size\(max-content,\s*min\(size,\s*6rem\)\)/
        )
    })

    it("o chip sozinho, curto ou longo, não ganha largura mínima fixa fora do suporte a calc-size", () => {
        assert.doesNotMatch(declarationsOf(".uk-chip"), /min-width/)
    })

    it("o botão de largura total continua ocupando toda a largura", () => {
        assert.match(declarationsOf(".uk-button--full-width"), /width:\s*100%/)
    })
})
