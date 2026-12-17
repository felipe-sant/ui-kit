import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "FilterGroup.tsx")

describe("FilterGroup no servidor", () => {
    it("renderiza sem janela de navegador e com o conteúdo esperado", async () => {
        const html = await renderOnServer(componentPath, "default", {
            label: "Filtrar por área",
            options: [
                { value: "web", label: "Web" },
                { value: "api", label: "API" }
            ],
            value: ["web"],
            onChange: () => {}
        })

        assert.match(html, /<div[^>]*role="group"[^>]*aria-label="Filtrar por área"/)
        assert.match(html, /<button[^>]*aria-pressed="true"[^>]*><span class="uk-filter-group__check"><svg[^>]*>.*<\/svg><\/span>Web<\/button>/)
        assert.match(html, /<button[^>]*aria-pressed="false"[^>]*><span class="uk-filter-group__check"><svg[^>]*>.*<\/svg><\/span>API<\/button>/)
    })

    it("não renderiza nada com a lista de opções vazia", async () => {
        const html = await renderOnServer(componentPath, "default", { label: "Filtrar", options: [], value: [], onChange: () => {} })

        assert.equal(html, "")
    })

    it("renderiza o modo de escolha única com um ativo", async () => {
        const html = await renderOnServer(componentPath, "default", {
            label: "Filtrar por área",
            options: [
                { value: "web", label: "Web" },
                { value: "api", label: "API" }
            ],
            selection: "single",
            value: "api",
            onChange: () => {}
        })

        assert.match(html, /<button[^>]*aria-pressed="false"[^>]*><span class="uk-filter-group__check"><svg[^>]*>.*<\/svg><\/span>Web<\/button>/)
        assert.match(html, /<button[^>]*aria-pressed="true"[^>]*><span class="uk-filter-group__check"><svg[^>]*>.*<\/svg><\/span>API<\/button>/)
        assert.equal(html.match(/aria-pressed="true"/g)?.length, 1)
    })

    it("renderiza o formato que rola com a classe modificadora e sem acessar a janela", async () => {
        const html = await renderOnServer(componentPath, "default", {
            label: "Filtrar por área",
            options: [{ value: "web", label: "Web" }],
            value: [],
            layout: "scroll",
            onChange: () => {}
        })

        assert.match(html, /<div[^>]*class="uk-filter-group uk-filter-group--scroll"/)
    })
})
