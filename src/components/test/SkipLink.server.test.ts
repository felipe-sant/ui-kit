import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "SkipLink.tsx")

describe("SkipLink no servidor", () => {
    it("renderiza sem janela de navegador, com o destino e o texto esperados", async () => {
        const html = await renderOnServer(componentPath, "default", { targetId: "conteudo", children: "Pular" })

        assert.equal(html, '<a href="#conteudo" class="uk-skip-link">Pular</a>')
    })
})
