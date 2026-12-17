import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import checkExportsOnServer from "#src/testing/checkExportsOnServer.ts"
import findKitModules from "#src/testing/findKitModules.ts"
import loadModulesOnServer from "#src/testing/loadModulesOnServer.ts"
import kitServerSamples from "#src/testing/serverSamples/kitServerSamples.ts"
import markdownServerSamples from "#src/testing/serverSamples/markdownServerSamples.ts"

const sourceFolder = join(import.meta.dirname, "..", "..")
const NOT_PUBLISHED_FOLDERS = ["testing", "catalog", "build"]

describe("O kit no servidor", () => {
    it("o processo não tem janela nem documento de navegador", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    it("todos os arquivos do kit carregam sem acessar a janela nem o documento", async () => {
        const paths = findKitModules(sourceFolder, NOT_PUBLISHED_FOLDERS)

        assert.ok(paths.includes(join(sourceFolder, "index.ts")))
        assert.ok(paths.includes(join(sourceFolder, "markdown.ts")))
        assert.deepEqual(await loadModulesOnServer(paths), [])
    })

    it("cada componente da entrada principal tem amostra e é desenhado no servidor", async () => {
        assert.deepEqual(await checkExportsOnServer(join(sourceFolder, "index.ts"), kitServerSamples), [])
    })

    it("cada componente da entrada do Markdown tem amostra e é desenhado no servidor", async () => {
        assert.deepEqual(await checkExportsOnServer(join(sourceFolder, "markdown.ts"), markdownServerSamples), [])
    })
})
