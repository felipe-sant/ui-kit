import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { effectiveValue, type ElementState } from "./cascade.ts"

const element = (overrides: Partial<ElementState> = {}): ElementState => ({
    classes: ["a"],
    attributes: {},
    states: [],
    ...overrides
})

describe("effectiveValue", () => {
    it("a regra de maior especificidade vence mesmo vindo antes", () => {
        const css = `.a[x="1"] { color: red; } .a { color: blue; }`

        assert.equal(effectiveValue(css, element({ attributes: { x: "1" } }), "color"), "red")
    })

    it("com a mesma especificidade vence a regra que vem depois", () => {
        assert.equal(effectiveValue(`.a { color: red; } .a { color: blue; }`, element(), "color"), "blue")
    })

    it("o seletor com estado só vale quando o elemento está no estado", () => {
        const css = `.a { color: red; } .a:hover:not(:disabled) { color: blue; }`

        assert.equal(effectiveValue(css, element(), "color"), "red")
        assert.equal(effectiveValue(css, element({ states: [":hover"] }), "color"), "blue")
        assert.equal(effectiveValue(css, element({ states: [":hover", ":disabled"] }), "color"), "red")
    })

    it("o bloco de mídia só vale quando a consulta está ativa", () => {
        const css = `.a { color: red; } @media (hover: hover) { .a { color: blue; } }`

        assert.equal(effectiveValue(css, element(), "color"), "red")
        assert.equal(effectiveValue(css, element(), "color", ["(hover: hover)"]), "blue")
    })

    it("o padding abreviado vale para o lado pedido", () => {
        assert.equal(effectiveValue(`.a { padding: 1px 2px; }`, element(), "padding-left"), "2px")
        assert.equal(effectiveValue(`.a { padding: 1px 2px; }`, element(), "padding-top"), "1px")
    })

    it("seletor com ancestral não casa com o elemento", () => {
        assert.equal(effectiveValue(`:root .a { color: red; }`, element(), "color"), undefined)
    })
})
