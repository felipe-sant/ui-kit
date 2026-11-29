import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { after, before, describe, it } from "node:test"
import { build } from "vite"
import createLibraryConfig from "#src/build/createLibraryConfig.ts"
import findUnprefixedClasses from "#src/styles/findUnprefixedClasses.ts"

const projectRoot = dirname(dirname(import.meta.dirname))
const scriptPath = join(projectRoot, "scripts", "build.ts")
const workFolder = mkdtempSync(join(tmpdir(), "ui-kit-build-"))
const outputFolder = join(workFolder, "dist")

describe("comando build", () => {
    before(() => {
        mkdirSync(join(outputFolder, "catalog"), { recursive: true })
        writeFileSync(join(outputFolder, "catalog", "index.html"), "<html></html>")
        execFileSync("node", [scriptPath, outputFolder], { cwd: workFolder })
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

    it("entrega o components.css", () => {
        assert.match(readFileSync(join(outputFolder, "components.css"), "utf8"), /box-sizing:\s*border-box/)
    })

    it("só usa classes com o prefixo uk-: acusa qual classe está errada", () => {
        for (const file of ["tokens.css", "components.css"]) {
            assert.deepEqual(findUnprefixedClasses(readFileSync(join(outputFolder, file), "utf8")), [], file)
        }
    })

    it("não cita o componente de exemplo na biblioteca nem nos tipos", () => {
        const bundle = readFileSync(join(outputFolder, "index.js"), "utf8")
        const declaration = readFileSync(join(outputFolder, "index.d.ts"), "utf8")

        assert.doesNotMatch(bundle + declaration, /ExampleButton/)
    })
})

describe("pacote visto por um consumidor", () => {
    const packageJson = JSON.parse(readFileSync(join(projectRoot, "package.json"), "utf8"))
    const consumerFolder = join(workFolder, "consumer")
    const installedPackage = join(consumerFolder, "node_modules", packageJson.name)

    before(() => {
        mkdirSync(installedPackage, { recursive: true })
        mkdirSync(join(consumerFolder, "node_modules", "@types"), { recursive: true })
        symlinkSync(join(projectRoot, "node_modules", "react"), join(consumerFolder, "node_modules", "react"))
        symlinkSync(join(projectRoot, "node_modules", "@types", "react"), join(consumerFolder, "node_modules", "@types", "react"))
        cpSync(join(projectRoot, "package.json"), join(installedPackage, "package.json"))
        cpSync(outputFolder, join(installedPackage, "dist"), { recursive: true })
        writeFileSync(join(consumerFolder, "index.ts"), `import * as kit from "${packageJson.name}"\nexport default kit\n`)
    })

    it("resolve a biblioteca e os dois arquivos de estilo pelos caminhos públicos", () => {
        const resolveFromConsumer = createRequire(join(consumerFolder, "index.js")).resolve

        assert.ok(resolveFromConsumer(`${packageJson.name}/tokens.css`).endsWith("tokens.css"))
        assert.ok(resolveFromConsumer(`${packageJson.name}/components.css`).endsWith("components.css"))
    })

    it("passa na checagem de tipos sem depender do que fica fora do pacote", () => {
        execFileSync(
            join(projectRoot, "node_modules", ".bin", "tsc"),
            ["--noEmit", "--strict", "--module", "nodenext", "--moduleResolution", "nodenext", "--types", "", join(consumerFolder, "index.ts")],
            { cwd: consumerFolder }
        )
    })

    it("aponta main e types para a biblioteca gerada", () => {
        assert.equal(packageJson.main, "./dist/index.js")
        assert.equal(packageJson.types, "./dist/index.d.ts")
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
