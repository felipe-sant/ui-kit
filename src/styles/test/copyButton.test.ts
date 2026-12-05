import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = removeMediaBlocks(readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8"))

const successSelector = ".uk-button.uk-copy-button--success"
const successHoverSelector = ".uk-button.uk-copy-button--success:hover:not(:disabled):not([aria-disabled=\"true\"])"

const declarationsOf = (selector: string): string => {
    const rule = findRules(css).find((candidate) => candidate.selectors.includes(selector))
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("uk-copy-button--success", () => {
    it("pinta o texto e o ícone do sucesso com a cor de sucesso do kit", () => {
        assert.match(declarationsOf(successSelector), /color:\s*var\(--success-ink\)/)
    })

    it("mantém a cor de sucesso com o ponteiro em cima", () => {
        assert.match(declarationsOf(successHoverSelector), /color:\s*var\(--success-ink\)/)
    })
})
