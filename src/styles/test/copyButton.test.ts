import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = removeMediaBlocks(readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8"))

const successSelector = ".uk-button.uk-copy-button--success"
const failureSelector = ".uk-button.uk-copy-button--failure"
const failureHoverSelector = ".uk-button.uk-copy-button--failure:hover:not(:disabled):not([aria-disabled=\"true\"])"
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

describe("uk-copy-button--failure", () => {
    it("pinta o texto e o ícone da falha com a cor de perigo do kit, também com o ponteiro em cima", () => {
        assert.match(declarationsOf(failureSelector), /color:\s*var\(--danger-ink\)/)
        assert.match(declarationsOf(failureHoverSelector), /color:\s*var\(--danger-ink\)/)
    })
})

describe("uk-copy-button__labels", () => {
    it("empilha os três textos no mesmo lugar e esconde os que não estão ativos sem tirar o espaço", () => {
        assert.match(declarationsOf(".uk-copy-button__labels"), /display:\s*inline-grid/)
        assert.match(declarationsOf(".uk-copy-button__labels"), /justify-items:\s*start/)
        assert.match(declarationsOf(".uk-copy-button__label"), /grid-area:\s*1\s*\/\s*1/)
        assert.match(declarationsOf('.uk-copy-button__label[aria-hidden="true"]'), /visibility:\s*hidden/)
    })
})
