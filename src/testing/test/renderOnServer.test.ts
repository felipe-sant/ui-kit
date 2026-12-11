import assert from "node:assert/strict"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const probeFolder = mkdtempSync(join(tmpdir(), "ui-kit-server-probe-"))

const writeProbe = (name: string, source: string): string => {
    const path = join(probeFolder, name)
    writeFileSync(path, source)
    return path
}

describe("renderOnServer", () => {
    after(() => rmSync(probeFolder, { recursive: true, force: true }))

    it("roda sem janela de navegador no processo", () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
    })

    it("renderiza um componente da entrada pública para texto", async () => {
        const html = await renderOnServer(join(import.meta.dirname, "..", "..", "index.ts"), "Chip", {
            children: "TypeScript"
        })

        assert.equal(html, '<span class="uk-chip">TypeScript</span>')
    })

    it("falha quando o módulo acessa a janela ao ser importado", async () => {
        const probe = writeProbe(
            "TouchesWindow.tsx",
            'const width = window.innerWidth\nexport default () => width\n'
        )

        await assert.rejects(renderOnServer(probe, "default", {}), /window is not defined/)
    })

    it("falha quando o componente acessa a janela ao renderizar", async () => {
        const probe = writeProbe(
            "TouchesWindowOnRender.tsx",
            'export default () => window.innerWidth\n'
        )

        await assert.rejects(renderOnServer(probe, "default", {}), /window is not defined/)
    })

    it("falha quando o módulo não tem a exportação pedida", async () => {
        const probe = writeProbe("Empty.tsx", "export const other = 1\n")

        await assert.rejects(renderOnServer(probe, "default", {}), /exportação/)
    })
})
