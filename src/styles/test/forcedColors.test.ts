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

describe("borda de erro do campo no alto contraste", () => {
    const invalidSelector = ".uk-text-field__control--invalid"

    it("o campo com erro mostra borda de 2px na cor de destaque do sistema no modo de alto contraste", () => {
        const declarations = declarationsIn(forcedColorsCss, invalidSelector)

        assert.match(declarations, /border-width:\s*var\(--border-width-active\)/)
        assert.match(declarations, /border-color:\s*Highlight/)
    })

    it("o campo com erro no alto contraste compensa o espaço interno pela borda mais grossa", () => {
        const declarations = declarationsIn(forcedColorsCss, invalidSelector)
        const thickness = "\\(var\\(--border-width-active\\) - var\\(--border-width\\)\\)"

        assert.match(declarations, new RegExp(`padding:\\s*calc\\(var\\(--space-3\\) - ${thickness}\\)\\s+calc\\(var\\(--space-4\\) - ${thickness}\\)`))
    })

    it("uma única regra cobre o campo de uma linha e a área de texto, porque os dois usam a mesma classe", () => {
        const fieldRules = findRules(forcedColorsCss).filter((rule) => rule.selectors.some((selector) => selector.includes("uk-text-field")))

        assert.deepEqual(fieldRules.map((rule) => rule.selectors), [[invalidSelector]])
    })

    it("fora do alto contraste a borda de erro continua na cor de erro do kit, sem mudar a espessura nem o espaço interno", () => {
        const declarations = declarationsIn(cssOutsideMedia, invalidSelector)

        assert.match(declarations, /border-color:\s*var\(--danger-ink\)/)
        assert.doesNotMatch(declarations, /border-width|padding/)
    })

    it("fora do alto contraste a base do campo continua com borda de 1px e o espaço interno de sempre", () => {
        const declarations = declarationsIn(cssOutsideMedia, ".uk-text-field__control")

        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--border-control\)/)
        assert.match(declarations, /padding:\s*var\(--space-3\) var\(--space-4\)/)
    })
})
