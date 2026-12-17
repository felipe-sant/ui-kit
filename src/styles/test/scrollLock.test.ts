import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")

describe("trava de rolagem da página", () => {
    it("a classe de trava impede a rolagem do corpo da página", () => {
        const rule = findRules(css).find((candidate) => candidate.selectors.join() === ".uk-scroll-locked")

        assert.ok(rule, "regra .uk-scroll-locked não encontrada")
        assert.match(rule.declarations, /overflow:\s*hidden/)
    })
})
