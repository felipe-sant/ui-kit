import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "SearchInput.tsx")

describe("SearchInput no servidor", () => {
    it("renderiza sem janela de navegador, com o campo, o rótulo e o botão de limpar", async () => {
        const html = await renderOnServer(componentPath, "default", {
            label: "Buscar projetos",
            clearLabel: "Limpar busca",
            value: "react",
            placeholder: "Buscar",
            onChange: () => {}
        })

        assert.match(html, /<input[^>]*type="search"[^>]*value="react"/)
        assert.match(html, /Buscar projetos/)
        assert.match(html, /<button[^>]*aria-label="Limpar busca"/)
    })

    it("não renderiza o botão de limpar com o campo vazio", async () => {
        const html = await renderOnServer(componentPath, "default", {
            label: "Buscar projetos",
            clearLabel: "Limpar busca",
            value: "",
            onChange: () => {}
        })

        assert.doesNotMatch(html, /<button/)
    })
})
