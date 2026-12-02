import assert from "node:assert/strict"
import { mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, before, describe, it } from "node:test"
import buildLibrary from "#src/build/buildLibrary.ts"

const projectRoot = dirname(dirname(dirname(import.meta.dirname)))
const entry = join(projectRoot, "src", "testing", "ExampleButton.tsx")
const executionFolder = mkdtempSync(join(tmpdir(), "ui-kit-cwd-"))
const outputFolder = join(executionFolder, "out")
const originalFolder = process.cwd()

describe("buildLibrary", () => {
    before(async () => {
        process.chdir(executionFolder)
        await buildLibrary(projectRoot, entry, outputFolder)
    })

    after(() => {
        process.chdir(originalFolder)
        rmSync(executionFolder, { recursive: true, force: true })
    })

    it("não deixa caminho absoluto da máquina na biblioteca, mesmo rodando fora da raiz", () => {
        const bundle = readFileSync(join(outputFolder, "index.js"), "utf8")

        assert.match(bundle, /uk-example-button/)
        assert.doesNotMatch(bundle, new RegExp(`${projectRoot}|${executionFolder}|\\.\\./`))
    })

    it("devolve a pasta de execução original ao terminar", () => {
        assert.equal(process.cwd(), executionFolder)
    })
})
