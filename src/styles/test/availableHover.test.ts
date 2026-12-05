import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { hasExclusionsOnHover } from "./availableHover.ts"

const component = ".uk-icon-button"
const hover = `${component}:hover`
const notDisabled = ":not(:disabled)"
const notAriaDisabled = ':not([aria-disabled="true"])'

describe("hasExclusionsOnHover", () => {
    it("aceita as duas exclusões no mesmo elemento do hover", () => {
        assert.ok(hasExclusionsOnHover(`${hover}${notDisabled}${notAriaDisabled}`, component))
    })

    it("aceita as exclusões em outra ordem", () => {
        assert.ok(hasExclusionsOnHover(`${hover}${notAriaDisabled}${notDisabled}`, component))
    })

    it("aceita as exclusões antes do hover no mesmo elemento", () => {
        assert.ok(hasExclusionsOnHover(`.uk-icon-button${notDisabled}${notAriaDisabled}:hover`, component))
    })

    it("aceita o elemento do hover depois de um ancestral por atributo com til", () => {
        assert.ok(hasExclusionsOnHover(`[class~="theme"] ${hover}${notDisabled}${notAriaDisabled}`, component))
    })

    it("aceita um atributo com til no mesmo elemento do hover", () => {
        assert.ok(hasExclusionsOnHover(`${component}[class~="large"]${notDisabled}${notAriaDisabled}:hover`, component))
    })

    it("recusa a exclusão em um elemento de dentro", () => {
        assert.ok(!hasExclusionsOnHover(`${hover} .uk-icon${notDisabled}${notAriaDisabled}`, component))
    })

    it("recusa a exclusão em um elemento de fora", () => {
        assert.ok(!hasExclusionsOnHover(`${notDisabled}${notAriaDisabled} > ${hover}`, component))
    })

    it("recusa a exclusão dentro de um agrupamento", () => {
        assert.ok(!hasExclusionsOnHover(`${hover}:is(${notDisabled}${notAriaDisabled})`, component))
        assert.ok(!hasExclusionsOnHover(`${hover}:where(${notDisabled}${notAriaDisabled})`, component))
    })

    it("recusa as exclusões dentro de :has()", () => {
        assert.ok(!hasExclusionsOnHover(`${hover}:has(${notDisabled}${notAriaDisabled})`, component))
    })

    it("recusa as exclusões dentro de outro :not()", () => {
        assert.ok(!hasExclusionsOnHover(`${hover}:not(${notDisabled}${notAriaDisabled})`, component))
    })

    it("recusa as exclusões dentro de um :not() com outro elemento", () => {
        assert.ok(!hasExclusionsOnHover(`${hover}:not(.x ${notDisabled}${notAriaDisabled})`, component))
    })

    it("recusa um componente de nome mais longo que começa igual", () => {
        assert.ok(!hasExclusionsOnHover(`${component}-group:hover${notDisabled}${notAriaDisabled}`, component))
    })

    it("recusa quando falta uma das exclusões", () => {
        assert.ok(!hasExclusionsOnHover(`${hover}${notDisabled}`, component))
        assert.ok(!hasExclusionsOnHover(`${hover}${notAriaDisabled}`, component))
    })

    it("recusa quando o seletor não tem o hover", () => {
        assert.ok(!hasExclusionsOnHover(`.uk-chip${notDisabled}${notAriaDisabled}`, component))
    })
})
