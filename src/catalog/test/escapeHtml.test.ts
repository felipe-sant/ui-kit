import assert from "node:assert/strict"
import { describe, it } from "node:test"
import escapeHtml from "#src/catalog/escapeHtml.ts"

describe("escapeHtml", () => {
    it("troca os caracteres que o HTML interpreta", () => {
        assert.equal(escapeHtml(`<a href="x">&'</a>`), "&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;")
    })

    it("mantém o texto comum como está", () => {
        assert.equal(escapeHtml("Fundo da página"), "Fundo da página")
    })

    it("devolve texto vazio quando o texto é vazio", () => {
        assert.equal(escapeHtml(""), "")
    })
})
