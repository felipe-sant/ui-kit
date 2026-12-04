import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)
const forcedColorsCss = extractMediaBlocks(css, "(forced-colors: active)")

const declarationsIn = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("ponto do Badge no alto contraste", () => {
    it("o ponto do Badge usa cor do sistema no modo de alto contraste", () => {
        assert.match(declarationsIn(forcedColorsCss, ".uk-badge__dot"), /background-color:\s*CanvasText/)
    })

    it("uma única regra cobre as três variações, porque todas usam a mesma classe do ponto", () => {
        const dotRules = findRules(forcedColorsCss).filter((rule) => rule.selectors.some((selector) => selector.includes("uk-badge")))

        assert.deepEqual(dotRules.map((rule) => rule.selectors), [[".uk-badge__dot"]])
    })

    it("fora do alto contraste o ponto continua na cor do texto de cada variação", () => {
        assert.match(declarationsIn(cssOutsideMedia, ".uk-badge__dot"), /background-color:\s*currentColor/)
    })
})
