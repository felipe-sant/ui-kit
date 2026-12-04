import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, describe, it } from "node:test"

const scriptPath = join(dirname(import.meta.dirname), "buildCatalog.ts")
const outputFolder = mkdtempSync(join(tmpdir(), "ui-kit-catalog-"))

describe("comando catalog", () => {
    after(() => rmSync(outputFolder, { recursive: true, force: true }))

    it("grava a página, os estilos e as fontes na pasta informada", () => {
        const catalogFolder = join(outputFolder, "nested", "catalog")

        execFileSync("node", [scriptPath, catalogFolder])

        assert.match(readFileSync(join(catalogFolder, "index.html"), "utf8"), /<h1/)
        assert.match(readFileSync(join(catalogFolder, "tokens.css"), "utf8"), /--bg-page: #fbf9f5;/)
        assert.match(readFileSync(join(catalogFolder, "catalog.css"), "utf8"), /\.catalog-page/)
        assert.ok(existsSync(join(catalogFolder, "fonts", "bricolage-grotesque-latin-opsz-normal.woff2")))
    })

    it("mostra os 23 ícones do kit em 24 pixels, sem marcas", () => {
        const catalogFolder = join(outputFolder, "icons", "catalog")

        execFileSync("node", [scriptPath, catalogFolder])

        const html = readFileSync(join(catalogFolder, "index.html"), "utf8")
        assert.equal(html.match(/<svg [^>]*width="24"[^>]*height="24"/g)?.length, 23)
        assert.equal(html.match(/class="catalog-icon-name"/g)?.length, 23)
        assert.doesNotMatch(html, /github|linkedin/i)
    })

    it("o catálogo gerado carrega as declarações de fonte geradas", () => {
        const catalogFolder = join(outputFolder, "fonts-catalog")

        execFileSync("node", [scriptPath, catalogFolder])

        const fontsCss = readFileSync(join(catalogFolder, "fonts.css"), "utf8")
        assert.match(fontsCss, /url\("fonts\/bricolage-grotesque-latin-opsz-normal\.woff2"\)/)
        assert.match(fontsCss, /font-weight: 600 800;/)
        assert.match(readFileSync(join(catalogFolder, "index.html"), "utf8"), /<link rel="stylesheet" href="fonts\.css">/)
    })

    it("o estilo do catálogo não repete declarações de fonte nem o tamanho e a altura de linha do corpo", () => {
        const catalogCss = readFileSync(join(dirname(scriptPath), "..", "src", "catalog", "catalog.css"), "utf8")

        assert.doesNotMatch(catalogCss, /@font-face/)
        assert.doesNotMatch(catalogCss, /font-size: 1rem/)
        assert.doesNotMatch(catalogCss, /line-height: 1\.65/)
    })
})
