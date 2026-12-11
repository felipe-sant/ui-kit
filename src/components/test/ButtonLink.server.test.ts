import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "ButtonLink.tsx")

describe("ButtonLink no servidor", () => {
    it("renderiza o destino interno sem janela de navegador", async () => {
        const html = await renderOnServer(componentPath, "default", { href: "/projetos", children: "Ver" })

        assert.equal(html, '<a href="/projetos" class="uk-button uk-button--primary uk-button--md uk-button-link">Ver</a>')
    })

    it("renderiza o destino externo com aviso e proteção de origem", async () => {
        const html = await renderOnServer(componentPath, "default", {
            href: "https://exemplo.com",
            external: true,
            externalNotice: "nova aba",
            children: "Site"
        })

        assert.match(html, /target="_blank"/)
        assert.match(html, /rel="noopener noreferrer"/)
        assert.match(html, /<span class="uk-visually-hidden">nova aba<\/span>/)
    })
})
