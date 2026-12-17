import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

const props = (open: boolean) => ({
    open,
    onClose: () => {},
    title: "Título do diálogo",
    closeLabel: "Fechar diálogo",
    children: "Conteúdo do diálogo"
})

describe("Modal no servidor", () => {
    it("o processo não tem janela de navegador", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    it("fechado, é renderizado sem erro e sem nada do diálogo", async () => {
        const html = await renderOnServer(entry, "Modal", props(false))

        assert.equal(html, "")
    })

    it("marcado como aberto, é renderizado sem erro e sai sem o diálogo", async () => {
        const html = await renderOnServer(entry, "Modal", props(true))

        assert.equal(html, "")
    })
})
