import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

const props = (status: string, children?: string) => ({
    headingId: "projetos",
    title: "Projetos",
    headingLevel: 2,
    status,
    skeleton: "Esqueleto",
    loadingLabel: "Carregando",
    errorTitle: "Falhou",
    retryLabel: "Tentar de novo",
    onRetry: () => {},
    children
})

describe("AsyncSection no servidor", () => {
    it("o processo não tem janela de navegador", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    it("carregando, é renderizado sem erro, só com o esqueleto", async () => {
        const html = await renderOnServer(entry, "AsyncSection", props("loading", "Dados"))

        assert.match(html, /<h2[^>]*id="projetos"/)
        assert.match(html, /Esqueleto/)
        assert.doesNotMatch(html, /Dados|Falhou/)
    })

    it("com dados, é renderizado sem erro, só com os dados", async () => {
        const html = await renderOnServer(entry, "AsyncSection", props("ready", "Dados"))

        assert.match(html, /Dados/)
        assert.doesNotMatch(html, /Esqueleto|Falhou/)
    })

    it("com erro e sem dados, é renderizado sem erro, só com o aviso", async () => {
        const html = await renderOnServer(entry, "AsyncSection", props("error"))

        assert.match(html, /role="alert"/)
        assert.match(html, /Falhou/)
        assert.match(html, /Tentar de novo/)
    })

    it("com erro e dados anteriores, o aviso vem antes dos dados", async () => {
        const html = await renderOnServer(entry, "AsyncSection", props("error", "Dados"))

        assert.ok(html.indexOf("Falhou") < html.indexOf("Dados"))
    })
})
