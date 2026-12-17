import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

const props = (status: string) => ({
    status,
    skeleton: "Esqueleto",
    error: "Erro",
    children: "Dados",
    loadingLabel: "Carregando"
})

describe("SkeletonSwap no servidor", () => {
    it("o processo não tem janela de navegador", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    it("carregando, é renderizado sem erro, só com o esqueleto e o aviso", async () => {
        const html = await renderOnServer(entry, "SkeletonSwap", props("loading"))

        assert.match(html, /Esqueleto/)
        assert.match(html, /Carregando/)
        assert.doesNotMatch(html, /Erro|Dados/)
    })

    it("com erro, é renderizado sem erro, só com o conteúdo de erro", async () => {
        const html = await renderOnServer(entry, "SkeletonSwap", props("error"))

        assert.match(html, /Erro/)
        assert.doesNotMatch(html, /Esqueleto|Dados|Carregando/)
    })

    it("com dados, é renderizado sem erro, só com os dados", async () => {
        const html = await renderOnServer(entry, "SkeletonSwap", props("ready"))

        assert.match(html, /Dados/)
        assert.doesNotMatch(html, /Esqueleto|Erro|Carregando/)
    })
})
