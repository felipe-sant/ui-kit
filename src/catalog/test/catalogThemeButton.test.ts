import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { findRules } from "#src/styles/test/findRules.ts"
import { MINIMUM_CONTROL_CONTRAST, borderTokenOf, contrastOverPage } from "#src/styles/test/tokenContrast.ts"

const css = readFileSync(join(import.meta.dirname, "..", "catalog.css"), "utf8")

const baseRule = findRules(css).find((rule) => rule.selectors.includes(".catalog-theme-button"))
const borderToken = borderTokenOf(baseRule?.declarations ?? "")

describe("borda do botão de tema do catálogo", () => {
    it("usa a borda de controle com pelo menos 3:1 sobre o fundo da página", () => {
        assert.equal(borderToken, "border-control")

        for (const theme of ["light", "dark"] as const) {
            const contrast = contrastOverPage("border-control", theme)
            assert.ok(contrast >= MINIMUM_CONTROL_CONTRAST, `border-control no tema ${theme}: ${contrast.toFixed(2)}:1`)
        }
    })
})
