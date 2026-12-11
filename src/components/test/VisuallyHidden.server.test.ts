import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "VisuallyHidden.tsx")

describe("VisuallyHidden no servidor", () => {
    it("renderiza sem janela de navegador, com o conteúdo esperado", async () => {
        const html = await renderOnServer(componentPath, "default", { children: "Abre em nova aba" })

        assert.equal(html, '<span class="uk-visually-hidden">Abre em nova aba</span>')
    })

    it("renderiza como bloco com papel", async () => {
        const html = await renderOnServer(componentPath, "default", { as: "div", role: "status", children: "" })

        assert.equal(html, '<div class="uk-visually-hidden" role="status"></div>')
    })
})
