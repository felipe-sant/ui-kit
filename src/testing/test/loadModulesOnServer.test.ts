import assert from "node:assert/strict"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, describe, it } from "node:test"
import loadModulesOnServer from "#src/testing/loadModulesOnServer.ts"

const probeFolder = mkdtempSync(join(tmpdir(), "ui-kit-load-probe-"))

const writeProbe = (name: string, source: string): string => {
    const path = join(probeFolder, name)
    writeFileSync(path, source)
    return path
}

describe("loadModulesOnServer", () => {
    after(() => rmSync(probeFolder, { recursive: true, force: true }))

    it("devolve lista vazia quando todos os módulos carregam", async () => {
        const clean = writeProbe("Clean.ts", "export default 1\n")
        const alsoClean = writeProbe("AlsoClean.ts", "export const value = 2\n")

        assert.deepEqual(await loadModulesOnServer([clean, alsoClean]), [])
    })

    it("aponta o arquivo que usa a janela ao ser carregado", async () => {
        const probe = writeProbe("TouchesWindow.ts", "export default window.innerWidth\n")

        const failures = await loadModulesOnServer([probe])

        assert.equal(failures.length, 1)
        assert.equal(failures[0]?.path, probe)
        assert.match(failures[0]?.message ?? "", /window is not defined/)
    })

    it("aponta o arquivo que usa o documento ao ser carregado", async () => {
        const probe = writeProbe("TouchesDocument.ts", "export default document.title\n")

        const failures = await loadModulesOnServer([probe])

        assert.equal(failures.length, 1)
        assert.match(failures[0]?.message ?? "", /document is not defined/)
    })

    it("junta as falhas de vários arquivos sem parar na primeira", async () => {
        const first = writeProbe("FirstBad.ts", "export default window.innerWidth\n")
        const clean = writeProbe("MiddleClean.ts", "export default 1\n")
        const second = writeProbe("SecondBad.ts", "export default document.title\n")

        const failures = await loadModulesOnServer([first, clean, second])

        assert.deepEqual(failures.map((failure) => failure.path), [first, second])
    })
})
