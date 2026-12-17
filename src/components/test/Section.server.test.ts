import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

describe("Section no servidor", () => {
    it("o processo não tem janela de navegador", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    it("é renderizada sem erro, com título, dica e conteúdo", async () => {
        const html = await renderOnServer(entry, "Section", {
            headingId: "projetos",
            title: "Projetos",
            headingLevel: 2,
            hint: "Os mais recentes",
            children: "Conteúdo"
        })

        assert.match(html, /<h2[^>]*id="projetos"/)
        assert.match(html, /Os mais recentes/)
        assert.match(html, /Conteúdo/)
    })
})
