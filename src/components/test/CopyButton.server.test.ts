import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "CopyButton.tsx")

describe("CopyButton no servidor", () => {
    it("renderiza sem janela de navegador e sem tocar na área de transferência", async () => {
        const html = await renderOnServer(componentPath, "default", {
            text: "oi@exemplo.com",
            successLabel: "Copiado",
            failureLabel: "Falhou",
            children: "Copiar e-mail"
        })

        assert.match(html, /<button[^>]*type="button"[^>]*>/)
        assert.match(html, /<span class="uk-copy-button__label">Copiar e-mail<\/span>/)
        assert.match(html, /<span class="uk-copy-button__label" aria-hidden="true">Copiado<\/span>/)
        assert.match(html, /<span class="uk-copy-button__label" aria-hidden="true">Falhou<\/span>/)
        assert.doesNotMatch(html, /oi@exemplo\.com/)
        assert.match(html, /<span class="uk-visually-hidden" role="status"><\/span>/)
    })
})
