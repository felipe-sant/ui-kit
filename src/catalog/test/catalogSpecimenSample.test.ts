import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { findRules } from "#src/styles/test/findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "catalog.css"), "utf8")

const declarations =
    findRules(css).find((rule) => rule.selectors.length === 1 && rule.selectors[0] === ".catalog-specimen-sample")
        ?.declarations ?? ""

describe("amostra de tipografia do catálogo", () => {
    it("a frase de exemplo permite quebrar palavra longa", () => {
        assert.match(declarations, /overflow-wrap:\s*anywhere/)
    })

    it("a frase de exemplo mantém a margem e a cor", () => {
        assert.match(declarations, /margin:\s*0/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
    })
})
