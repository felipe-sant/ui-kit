import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

describe("Reveal no servidor", () => {
    it("o processo não tem janela de navegador", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    it("a Reveal sai do servidor com o conteúdo visível", async () => {
        const html = await renderOnServer(entry, "Reveal", { children: "Conteúdo" })

        assert.match(html, /Conteúdo/)
        assert.match(html, /uk-reveal/)
        assert.doesNotMatch(html, /uk-reveal--hidden/)
    })

    it("com passo, sai visível e com o passo aplicado", async () => {
        const html = await renderOnServer(entry, "Reveal", { children: "Conteúdo", step: 3 })

        assert.match(html, /uk-reveal--step-3/)
        assert.doesNotMatch(html, /uk-reveal--hidden/)
    })
})
