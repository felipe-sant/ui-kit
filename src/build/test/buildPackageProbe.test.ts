import assert from "node:assert/strict"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { after, before, describe, it } from "node:test"
import buildPackage from "#src/build/buildPackage.ts"

const projectRoot = dirname(dirname(dirname(import.meta.dirname)))
const probeFolder = mkdtempSync(join(tmpdir(), "ui-kit-probe-"))
const outputFolder = join(probeFolder, "out")
const declarationFiles = (): string[] =>
    readdirSync(outputFolder, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".d.ts")).sort()

describe("buildPackage com componentes em subpastas", () => {
    before(async () => {
        mkdirSync(join(probeFolder, "src", "components"), { recursive: true })
        mkdirSync(join(probeFolder, "src", "styles"), { recursive: true })
        writeFileSync(join(probeFolder, "package.json"), JSON.stringify({ type: "module", imports: { "#src/*": "./src/*" } }))
        writeFileSync(join(probeFolder, "tsconfig.build.json"), JSON.stringify({
            extends: join(projectRoot, "tsconfig.build.json"),
            compilerOptions: { rootDir: "src", types: [] }
        }))
        writeFileSync(join(probeFolder, "src", "styles", "components.css"), ".uk-probe { box-sizing: border-box }")
        writeFileSync(join(probeFolder, "src", "styles", "base.css"), "body { margin: 0 }")
        writeFileSync(join(probeFolder, "src", "components", "B.ts"), "export const label: string = 'b'\nexport type Size = 1 | 2\n")
        writeFileSync(
            join(probeFolder, "src", "components", "A.ts"),
            'import { label } from "#src/components/B.ts"\nimport type { Size } from "#src/components/B.ts"\nexport const describeA = (size: Size): string => label + size\n'
        )
        writeFileSync(join(probeFolder, "src", "entry.ts"), 'export { describeA } from "#src/components/A.ts"\nexport type { Size } from "#src/components/B.ts"\n')
        writeFileSync(join(probeFolder, "src", "index.ts"), 'export const onlyInPublicEntry = 1\n')
        await buildPackage(probeFolder, join(probeFolder, "src", "entry.ts"), outputFolder)
    })

    after(() => rmSync(probeFolder, { recursive: true, force: true }))

    it("resolve o apelido interno ao empacotar e não o deixa no código gerado", () => {
        const bundle = readFileSync(join(outputFolder, "index.js"), "utf8")

        assert.doesNotMatch(bundle, /#src/)
        assert.match(bundle, /describeA/)
    })

    it("não deixa #src nem .ts nos tipos gerados", () => {
        for (const file of declarationFiles()) {
            const declaration = readFileSync(join(outputFolder, file), "utf8")

            assert.doesNotMatch(declaration, /#src/, file)
            assert.doesNotMatch(declaration, /\.tsx?["']/, file)
        }
    })

    it("aponta cada importação dos tipos para um arquivo de tipos que existe", () => {
        for (const file of declarationFiles()) {
            const declaration = readFileSync(join(outputFolder, file), "utf8")

            for (const [, specifier] of declaration.matchAll(/from "(\.{1,2}\/[^"]+)\.js"/g)) {
                assert.ok(existsSync(resolve(outputFolder, dirname(file), `${specifier}.d.ts`)), `${file} -> ${specifier}`)
            }
        }
    })

    it("gera os tipos a partir da mesma entrada do código, e não de uma entrada fixa", () => {
        assert.deepEqual(declarationFiles(), ["components/A.d.ts", "components/B.d.ts", "entry.d.ts"])
    })
})
