import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

describe("StateCard no servidor", () => {
    it("o processo não tem janela de navegador", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    for (const variant of ["empty", "error", "info"]) {
        it("no estado ${variant}, é renderizado sem erro, com texto, apoio, ícone e ação", async () => {
            const html = await renderOnServer(entry, "StateCard", {
                variant,
                title: "Principal",
                description: "Apoio",
                icon: "search",
                action: "Ação"
            })

            assert.match(html, new RegExp(`uk-state-card--${variant}`))
            assert.match(html, /Principal/)
            assert.match(html, /Apoio/)
            assert.match(html, /<svg/)
            assert.match(html, /Ação/)
        })
    }

    it("no erro, sai com o papel de alerta, e sem ele quando o anúncio é desligado", async () => {
        const announced = await renderOnServer(entry, "StateCard", { variant: "error", title: "Falhou" })
        const silent = await renderOnServer(entry, "StateCard", { variant: "error", title: "Falhou", announce: false })

        assert.match(announced, /role="alert"/)
        assert.doesNotMatch(silent, /role="alert"/)
    })
})
