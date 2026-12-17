import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "LoadError.tsx")

describe("LoadError no servidor", () => {
    it("renderiza sem janela de navegador e com o conteúdo esperado", async () => {
        const html = await renderOnServer(componentPath, "default", {
            title: "Não foi possível carregar",
            description: "Verifique a conexão",
            retryLabel: "Tentar de novo",
            onRetry: () => {}
        })

        assert.match(html, /<div[^>]*class="uk-load-error"[^>]*role="alert"[^>]*>/)
        assert.match(html, /Não foi possível carregar/)
        assert.match(html, /Verifique a conexão/)
        assert.match(html, /<button[^>]*type="button"[^>]*>.*Tentar de novo<\/button>/)
    })
})
