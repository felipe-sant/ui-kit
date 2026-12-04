import assert from "node:assert/strict"
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, before, describe, it } from "node:test"
import buildPackage from "#src/build/buildPackage.ts"

const projectRoot = dirname(dirname(dirname(import.meta.dirname)))
const entry = join(projectRoot, "src", "testing", "ExampleButton.tsx")
const executionFolder = mkdtempSync(join(tmpdir(), "ui-kit-package-"))
const outputFolder = join(executionFolder, "out")
const originalFolder = process.cwd()

describe("buildPackage", () => {
    before(async () => {
        process.chdir(executionFolder)
        await buildPackage(projectRoot, entry, outputFolder)
    })

    after(() => {
        process.chdir(originalFolder)
        rmSync(executionFolder, { recursive: true, force: true })
    })

    it("gera a biblioteca, os tipos e os dois arquivos de estilo", () => {
        for (const file of ["index.js", "testing/ExampleButton.d.ts", "tokens.css", "components.css"]) {
            assert.ok(existsSync(join(outputFolder, file)), file)
        }
    })

    it("gera o arquivo de fontes com os endereços apontando para a pasta de fontes do pacote", () => {
        const fontsCss = readFileSync(join(outputFolder, "fonts.css"), "utf8")

        assert.match(fontsCss, /url\("\.\.\/fonts\/[^"]+\.woff2"\)/)
    })

    it("publica o arquivo de base", () => {
        assert.ok(existsSync(join(outputFolder, "base.css")))
    })

    it("não deixa caminho absoluto da máquina na biblioteca, mesmo rodando fora da raiz", () => {
        const bundle = readFileSync(join(outputFolder, "index.js"), "utf8")

        assert.match(bundle, /uk-example-button/)
        assert.doesNotMatch(bundle, new RegExp(`${projectRoot}|${executionFolder}|\\.\\./`))
    })
})
