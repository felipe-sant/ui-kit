import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"
import { MINIMUM_CONTROL_CONTRAST, borderTokenOf, contrastOverPage } from "./tokenContrast.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")

const declarationsOf = (source: string, selector: string): string =>
    findRules(source).find((rule) => rule.selectors.includes(selector))?.declarations ?? ""

const normalBorderToken = borderTokenOf(declarationsOf(removeMediaBlocks(css), ".uk-button--secondary"))
const hoverSelector = '.uk-button--secondary:hover:not(:disabled):not([aria-disabled="true"])'
const hoverDeclarations = declarationsOf(extractMediaBlocks(css, "(hover: hover)"), hoverSelector)

describe("borda do botão secundário", () => {
    it("tem pelo menos 3:1 sobre o fundo da página nos dois temas", () => {
        assert.ok(normalBorderToken, "o botão secundário não define uma borda de token")

        for (const theme of ["light", "dark"] as const) {
            const contrast = contrastOverPage(normalBorderToken, theme)
            assert.ok(contrast >= MINIMUM_CONTROL_CONTRAST, `${normalBorderToken} no tema ${theme}: ${contrast.toFixed(2)}:1`)
        }
    })

    it("usa a borda de controle", () => {
        assert.equal(normalBorderToken, "border-control")
    })

    it("mantém a mesma borda no hover e continua mudando fundo e texto", () => {
        assert.equal(borderTokenOf(hoverDeclarations), normalBorderToken)
        assert.match(hoverDeclarations, /background-color:/)
        assert.match(hoverDeclarations, /color:\s*var\(--text-strong\)/)
    })
})
