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
})
