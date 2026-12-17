import assert from "node:assert/strict"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, describe, it } from "node:test"
import checkExportsOnServer from "#src/testing/checkExportsOnServer.ts"
import type ServerSample from "#src/testing/ServerSample.ts"

const probeFolder = mkdtempSync(join(tmpdir(), "ui-kit-exports-probe-"))
let probeCount = 0

const writeEntry = (source: string): string => {
    probeCount += 1
    const path = join(probeFolder, `Entry${probeCount}.ts`)
    writeFileSync(path, source)
    return path
}

const plain: ServerSample = { props: {} }
const empty: ServerSample = { props: {}, emptyOnServer: true }

describe("checkExportsOnServer", () => {
    after(() => rmSync(probeFolder, { recursive: true, force: true }))

    it("devolve lista vazia quando tudo está certo", async () => {
        const entry = writeEntry(
            'export const Alpha = () => "alfa"\nexport const Hidden = () => null\nexport type Label = string\n'
        )

        assert.deepEqual(await checkExportsOnServer(entry, { Alpha: plain, Hidden: empty }), [])
    })

    it("aponta o componente oferecido sem amostra", async () => {
        const entry = writeEntry('export const Alpha = () => "alfa"\nexport const Beta = () => "beta"\n')

        assert.deepEqual(await checkExportsOnServer(entry, { Alpha: plain }), ["sem amostra: Beta"])
    })

    it("aponta a amostra de um nome que a entrada não oferece", async () => {
        const entry = writeEntry('export const Alpha = () => "alfa"\n')

        assert.deepEqual(await checkExportsOnServer(entry, { Alpha: plain, Gone: plain }), [
            "amostra sem exportação: Gone"
        ])
    })

    it("aponta o componente que usa a janela ao desenhar, com a mensagem do erro", async () => {
        const entry = writeEntry("export const Alpha = () => window.innerWidth\n")

        const problems = await checkExportsOnServer(entry, { Alpha: plain })

        assert.equal(problems.length, 1)
        assert.match(problems[0] ?? "", /^erro ao renderizar Alpha: .*window is not defined/)
    })

    it("aponta o componente que sai vazio sem a marca de vazio no servidor", async () => {
        const entry = writeEntry("export const Alpha = () => null\n")

        assert.deepEqual(await checkExportsOnServer(entry, { Alpha: plain }), [
            "vazio sem a marca de vazio no servidor: Alpha"
        ])
    })

    it("aponta o componente marcado como vazio que desenha conteúdo", async () => {
        const entry = writeEntry('export const Alpha = () => "alfa"\n')

        assert.deepEqual(await checkExportsOnServer(entry, { Alpha: empty }), [
            "marcado como vazio no servidor, mas renderizou conteúdo: Alpha"
        ])
    })

    it("não pede amostra para o que a entrada oferece só como tipo", async () => {
        const entry = writeEntry("export type Label = string\nexport interface Size { value: number }\n")

        assert.deepEqual(await checkExportsOnServer(entry, {}), [])
    })

    it("lista todos os problemas juntos, sem parar no primeiro", async () => {
        const entry = writeEntry(
            'export const NoSample = () => "x"\nexport const Broken = () => window.innerWidth\nexport const Blank = () => null\n'
        )

        const problems = await checkExportsOnServer(entry, { Broken: plain, Blank: plain, Gone: plain })

        assert.equal(problems.length, 4)
        assert.ok(problems.includes("sem amostra: NoSample"))
        assert.ok(problems.includes("vazio sem a marca de vazio no servidor: Blank"))
        assert.ok(problems.includes("amostra sem exportação: Gone"))
        assert.ok(problems.some((problem) => problem.startsWith("erro ao renderizar Broken: ")))
    })
})
