import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "ChipsSkeleton.tsx")

describe("ChipsSkeleton no servidor", () => {
    it("renderiza sem janela de navegador, com os chips escondidos e o anúncio", async () => {
        const html = await renderOnServer(componentPath, "default", { count: 2, announceLabel: "Carregando filtros" })

        assert.match(html, /^<div class="uk-chips-skeleton">/)
        assert.equal(html.match(/<span class="uk-skeleton[^"]*" aria-hidden="true"><\/span>/g)?.length, 2)
        assert.match(html, /<span class="uk-visually-hidden" role="status">Carregando filtros<\/span>/)
    })
})
