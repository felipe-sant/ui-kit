import assert from "node:assert/strict"
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, before, describe, it } from "node:test"
import emitDeclarations from "#src/build/emitDeclarations.ts"

const projectRoot = dirname(dirname(dirname(import.meta.dirname)))
const probeFolder = mkdtempSync(join(tmpdir(), "ui-kit-declarations-"))
const outputFolder = join(probeFolder, "out")

describe("emitDeclarations", () => {
    before(() => {
        mkdirSync(join(probeFolder, "src", "probe", "deep"), { recursive: true })
        writeFileSync(join(probeFolder, "src", "index.ts"), 'export { x } from "./probe/x.ts"\n')
        writeFileSync(join(probeFolder, "src", "probe", "x.ts"), 'export { y } from "./deep/y.ts"\nexport const x = 1\n')
        writeFileSync(join(probeFolder, "src", "probe", "deep", "y.ts"), 'export { z } from "../../z.ts"\nexport const y = 1\n')
        writeFileSync(join(probeFolder, "src", "z.ts"), "export const z = 1\n")
        writeFileSync(join(probeFolder, "package.json"), JSON.stringify({ type: "module" }))
        writeFileSync(
            join(probeFolder, "tsconfig.json"),
            JSON.stringify({
                extends: join(projectRoot, "tsconfig.build.json"),
                compilerOptions: { rootDir: "src", types: [] },
                files: ["src/index.ts"]
            })
        )
        emitDeclarations(join(probeFolder, "tsconfig.json"), join(probeFolder, "src", "index.ts"), outputFolder)
    })

    after(() => rmSync(probeFolder, { recursive: true, force: true }))

    it("gera os tipos de todos os arquivos alcançados, inclusive em subpastas", () => {
        const files = readdirSync(outputFolder, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".d.ts"))

        assert.deepEqual(files.sort(), ["index.d.ts", "probe/deep/y.d.ts", "probe/x.d.ts", "z.d.ts"])
    })

    it("não deixa extensão .ts em nenhum dos tipos gerados", () => {
        const files = readdirSync(outputFolder, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".d.ts"))

        for (const file of files) {
            assert.doesNotMatch(readFileSync(join(outputFolder, file), "utf8"), /\.tsx?["']/, file)
        }
    })

    it("aponta os reexports relativos para .js", () => {
        assert.match(readFileSync(join(outputFolder, "probe", "x.d.ts"), "utf8"), /from "\.\/deep\/y\.js"/)
    })
})

describe("emitDeclarations em pasta de saída já usada", () => {
    const staleFolder = mkdtempSync(join(tmpdir(), "ui-kit-declarations-stale-"))
    const staleOutput = join(staleFolder, "out")

    before(() => {
        mkdirSync(join(staleFolder, "src"), { recursive: true })
        mkdirSync(join(staleOutput, "old"), { recursive: true })
        writeFileSync(join(staleOutput, "old", "Stale.d.ts"), "export {}\n")
        writeFileSync(join(staleOutput, "tokens.css"), ":root {}\n")
        writeFileSync(join(staleFolder, "src", "index.ts"), "export const x = 1\n")
        writeFileSync(join(staleFolder, "package.json"), JSON.stringify({ type: "module" }))
        writeFileSync(
            join(staleFolder, "tsconfig.json"),
            JSON.stringify({
                extends: join(projectRoot, "tsconfig.build.json"),
                compilerOptions: { rootDir: "src", types: [] },
                files: ["src/index.ts"]
            })
        )
        emitDeclarations(join(staleFolder, "tsconfig.json"), join(staleFolder, "src", "index.ts"), staleOutput)
    })

    after(() => rmSync(staleFolder, { recursive: true, force: true }))

    it("não deixa tipos antigos que sobraram na pasta de saída", () => {
        assert.equal(existsSync(join(staleOutput, "old", "Stale.d.ts")), false)
        assert.ok(existsSync(join(staleOutput, "index.d.ts")))
    })

    it("não apaga o que não é tipo na pasta de saída", () => {
        assert.ok(existsSync(join(staleOutput, "tokens.css")))
    })
})

describe("emitDeclarations com a pasta do projeto sem permissão de escrita", () => {
    const lockedFolder = mkdtempSync(join(tmpdir(), "ui-kit-declarations-locked-"))
    const lockedOutput = join(lockedFolder, "out")
    const lockedProject = join(lockedFolder, "project")

    before(() => {
        mkdirSync(join(lockedProject, "src"), { recursive: true })
        writeFileSync(join(lockedProject, "src", "index.ts"), "export const x = 1\n")
        writeFileSync(join(lockedProject, "package.json"), JSON.stringify({ type: "module" }))
        writeFileSync(
            join(lockedProject, "tsconfig.json"),
            JSON.stringify({
                extends: join(projectRoot, "tsconfig.build.json"),
                compilerOptions: { rootDir: "src", types: [] },
                files: ["src/index.ts"]
            })
        )
        chmodSync(lockedProject, 0o555)
        emitDeclarations(join(lockedProject, "tsconfig.json"), join(lockedProject, "src", "index.ts"), lockedOutput)
    })

    after(() => {
        chmodSync(lockedProject, 0o755)
        rmSync(lockedFolder, { recursive: true, force: true })
    })

    it("gera os tipos sem gravar arquivo de configuração na pasta do projeto", () => {
        assert.ok(existsSync(join(lockedOutput, "index.d.ts")))
        assert.deepEqual(readdirSync(lockedProject).sort(), ["package.json", "src", "tsconfig.json"])
    })
})
