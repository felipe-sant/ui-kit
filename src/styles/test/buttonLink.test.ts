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

    it("mostra o cursor de clique", () => {
        assert.match(declarationsOf(".uk-button-link"), /cursor:\s*pointer/)
    })

    it("no alto contraste o botão principal ganha borda de 1px na cor de botão do sistema", () => {
        assert.match(
            declarationsOf(".uk-button-link.uk-button--primary", forcedColorsCss),
            /border:\s*var\(--border-width\) solid ButtonText/
        )
    })
})
