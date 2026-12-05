import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")

const declarationsOf = (selector: string): string => {
    const rule = findRules(css).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("DropdownMenu no components.css", () => {
    it("cada opção tem a altura mínima do alvo de toque", () => {
        assert.match(declarationsOf(".uk-dropdown-menu__item"), /min-height:\s*var\(--hit-min\)/)
    })
})
