import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, describe, it } from "node:test"
import { JSDOM } from "jsdom"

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
        assert.equal(html.match(/<div class="catalog-icon"><svg [^>]*width="24"[^>]*height="24"/g)?.length, 23)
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

    it("o catálogo gerado traz o estilo e o script dos componentes, com o script clássico", () => {
        const catalogFolder = join(outputFolder, "components-catalog")

        execFileSync("node", [scriptPath, catalogFolder])

        assert.match(readFileSync(join(catalogFolder, "components.css"), "utf8"), /\.uk-visually-hidden/)
        const script = readFileSync(join(catalogFolder, "components.js"), "utf8")
        assert.ok(script.length > 0)
        assert.doesNotMatch(script, /^\s*(import|export)\s/m)
        assert.match(readFileSync(join(catalogFolder, "index.html"), "utf8"), /<script src="components\.js"><\/script>/)
    })

    it("o script gerado não leva o código de desenvolvimento do React", () => {
        const catalogFolder = join(outputFolder, "production-script")

        execFileSync("node", [scriptPath, catalogFolder])

        const script = readFileSync(join(catalogFolder, "components.js"), "utf8")
        assert.doesNotMatch(script, /jsxDEV/)
        assert.doesNotMatch(script, /\/src\/components\//)
    })

    it("o script gerado roda numa página sem erro e a amostra de cópia responde ao clique", async () => {
        const catalogFolder = join(outputFolder, "running-script")
        execFileSync("node", [scriptPath, catalogFolder])
        const dom = new JSDOM(readFileSync(join(catalogFolder, "index.html"), "utf8"), { runScripts: "outside-only" })
        const { window } = dom
        const errors: unknown[] = []
        window.addEventListener("error", (event) => errors.push(event.error))
        Object.defineProperty(window.navigator, "clipboard", {
            value: { writeText: () => Promise.resolve() },
            configurable: true
        })

        window.eval(readFileSync(join(catalogFolder, "components.js"), "utf8"))
        const sample = window.document.querySelector('[data-component-sample="copy-button-success"]')
        sample?.querySelector("button")?.dispatchEvent(new window.MouseEvent("click", { bubbles: true }))
        const activeLabelText = () => sample?.querySelector(".uk-copy-button__label:not([aria-hidden])")?.textContent
        const deadline = Date.now() + 2000
        while (activeLabelText() !== "Copiado" && Date.now() < deadline) {
            await new Promise((resolve) => setTimeout(resolve, 10))
        }

        assert.deepEqual(errors, [])
        assert.equal(activeLabelText(), "Copiado")
        window.close()
    })
})
