import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { after, describe, it } from "node:test"

const scriptPath = join(dirname(import.meta.dirname), "buildTokens.ts")
const outputFolder = mkdtempSync(join(tmpdir(), "ui-kit-tokens-"))

describe("comando build:tokens", () => {
    after(() => rmSync(outputFolder, { recursive: true, force: true }))

    it("grava o arquivo de estilos com os tokens do design system no caminho informado", () => {
        const outputPath = join(outputFolder, "nested", "tokens.css")

        execFileSync("node", [scriptPath, outputPath])

        const css = readFileSync(outputPath, "utf8")
        assert.match(css, /--bg-page: #fbf9f5;/)
        assert.match(css, /:root\[data-theme="dark"\]/)
    })
})
