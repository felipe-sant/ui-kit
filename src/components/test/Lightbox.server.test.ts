import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

const props = (open: boolean) => ({
    open,
    onClose: () => {},
    images: [
        { src: "/um.jpg", alt: "Primeira vista" },
        { src: "/dois.jpg", alt: "Segunda vista" }
    ],
    index: 0,
    onIndexChange: () => {},
    label: "Galeria ampliada",
    closeLabel: "Fechar galeria",
    previousLabel: "Imagem anterior",
    nextLabel: "Próxima imagem",
    counterLabel: (position: number, total: number) => `${position} de ${total}`
})

describe("Lightbox no servidor", () => {
    it("fechada, é renderizada sem erro e sem nada da ampliação", async () => {
        const html = await renderOnServer(entry, "Lightbox", props(false))

        assert.equal(html, "")
    })

    it("marcada como aberta, é renderizada sem erro e sai sem a ampliação", async () => {
        const html = await renderOnServer(entry, "Lightbox", props(true))

        assert.equal(html, "")
    })
})
