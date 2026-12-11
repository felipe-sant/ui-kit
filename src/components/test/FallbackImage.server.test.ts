import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "FallbackImage.tsx")

describe("FallbackImage no servidor", () => {
    it("renderiza a imagem sem janela de navegador", async () => {
        const html = await renderOnServer(componentPath, "default", { src: "/foto.png", alt: "Foto" })

        assert.match(html, /<img class="uk-fallback-image" alt="Foto" src="\/foto\.png"\/>/)
    })

    it("renderiza a reserva quando não há endereço", async () => {
        const html = await renderOnServer(componentPath, "default", { alt: "Foto" })

        assert.equal(html, '<div class="uk-fallback-image__placeholder" role="img" aria-label="Foto"></div>')
    })
})
