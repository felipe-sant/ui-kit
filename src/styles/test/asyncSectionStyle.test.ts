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

describe("visual do AsyncSection", () => {
    it("o aviso de falha do AsyncSection tem o espaço space-6 abaixo", () => {
        assert.match(declarationsOf(".uk-async-section__error"), /margin-bottom:\s*var\(--space-6\)/)
    })

    it("o aviso ocupa a largura do contêiner da seção", () => {
        assert.match(declarationsOf(".uk-async-section__error"), /width:\s*100%/)
    })

    it("o visual do aviso não é alterado: nenhuma regra do AsyncSection mexe em cor, fundo ou borda", () => {
        const rules = findRules(css).filter((rule) => rule.selectors.some((selector) => selector.includes("uk-async-section")))

        assert.ok(rules.length > 0)
        for (const rule of rules) {
            assert.doesNotMatch(rule.declarations, /color|background|border/)
        }
    })
})
