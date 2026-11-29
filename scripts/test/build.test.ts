import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, before, describe, it } from "node:test"
import { build } from "vite"
import createLibraryConfig from "#src/build/createLibraryConfig.ts"

const projectRoot = dirname(dirname(import.meta.dirname))
const scriptPath = join(projectRoot, "scripts", "build.ts")
const workFolder = mkdtempSync(join(tmpdir(), "ui-kit-build-"))
const outputFolder = join(workFolder, "dist")

describe("comando build", () => {
    before(() => {
        mkdirSync(join(outputFolder, "catalog"), { recursive: true })
        writeFileSync(join(outputFolder, "catalog", "index.html"), "<html></html>")
        execFileSync("node", [scriptPath, outputFolder], { cwd: projectRoot })
    })

    it("gera a biblioteca em ESM, os tipos e o tokens.css", () => {
        assert.ok(existsSync(join(outputFolder, "index.js")))
        assert.ok(existsSync(join(outputFolder, "index.d.ts")))
        assert.match(readFileSync(join(outputFolder, "tokens.css"), "utf8"), /--bg-page: #fbf9f5;/)
    })

    it("não gera saída CommonJS nem UMD", () => {
        const files = readdirSync(outputFolder)

        assert.deepEqual(files.filter((file) => /\.(cjs|umd\.js|umd\.cjs)$/.test(file)), [])
    })

    it("não apaga o que já estava na pasta de saída", () => {
        assert.ok(existsSync(join(outputFolder, "catalog", "index.html")))
    })

    it("não deixa import com extensão .ts nos tipos gerados", () => {
        const declaration = readFileSync(join(outputFolder, "index.d.ts"), "utf8")

        assert.doesNotMatch(declaration, /\.tsx?["']/)
        assert.doesNotMatch(declaration, /#src/)
    })

    it("não cita o componente de exemplo na biblioteca nem nos tipos", () => {
        const bundle = readFileSync(join(outputFolder, "index.js"), "utf8")
        const declaration = readFileSync(join(outputFolder, "index.d.ts"), "utf8")

        assert.doesNotMatch(bundle + declaration, /ExampleButton/)
    })
})

describe("configuração da biblioteca", () => {
    const componentOutput = join(workFolder, "component")

    after(() => rmSync(workFolder, { recursive: true, force: true }))

    it("mantém o React fora do código gerado", async () => {
        await build({
            ...createLibraryConfig(join(projectRoot, "src", "testing", "ExampleButton.tsx"), componentOutput),
            logLevel: "silent",
            configFile: false
        })

        const bundle = readFileSync(join(componentOutput, "index.js"), "utf8")
        assert.match(bundle, /from\s*["']react\/jsx-runtime["']/)
        assert.doesNotMatch(bundle, /react\.production|SECRET_INTERNALS|react-jsx-runtime/)
    })
})
