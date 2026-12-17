import assert from "node:assert/strict"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, before, describe, it } from "node:test"
import findKitModules from "#src/testing/findKitModules.ts"

const sourceFolder = mkdtempSync(join(tmpdir(), "ui-kit-find-modules-"))

const writeFile = (relativePath: string) => {
    const path = join(sourceFolder, relativePath)
    mkdirSync(join(path, ".."), { recursive: true })
    writeFileSync(path, "export default 1\n")
    return path
}

describe("findKitModules", () => {
    let found: string[]
    const expected: string[] = []

    before(() => {
        expected.push(writeFile("index.ts"))
        expected.push(writeFile("components/Button.tsx"))
        expected.push(writeFile("components/deep/Inner.ts"))
        expected.push(writeFile("hooks/useThing.ts"))
        expected.push(writeFile("hooks/nested/useOther.tsx"))
        writeFile("testing/helper.ts")
        writeFile("catalog/Sample.tsx")
        writeFile("build/Build.ts")
        writeFile("components/test/Button.test.tsx")
        writeFile("components/deep/test/Inner.helper.ts")
        writeFile("components/Button.test.tsx")
        writeFile("components/Other.test.ts")
        writeFile("components/types.d.ts")
        writeFile("components/readme.md")
        found = findKitModules(sourceFolder, ["testing", "catalog", "build"])
    })

    after(() => rmSync(sourceFolder, { recursive: true, force: true }))

    it("acha arquivos em pasta nova de primeiro nível e em subpastas", () => {
        for (const path of expected) {
            assert.ok(found.includes(path), `faltou ${path}`)
        }
    })

    it("deixa de fora pastas ignoradas, pastas de teste, arquivos de teste, declarações e outros formatos", () => {
        assert.deepEqual([...found].sort(), [...expected].sort())
    })

    it("devolve em ordem alfabética e sem repetição", () => {
        assert.deepEqual(found, [...new Set(found)].sort())
    })

    it("só ignora as pastas de primeiro nível que recebeu", () => {
        const nested = writeFile("components/build/Nested.ts")

        assert.ok(findKitModules(sourceFolder, ["testing", "catalog", "build"]).includes(nested))
    })
})
