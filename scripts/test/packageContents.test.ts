import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

const repositoryRoot = join(import.meta.dirname, "..", "..")

function listFontFiles(): string[] {
    return readdirSync(join(repositoryRoot, "fonts"), { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => `${join(entry.parentPath, entry.name).slice(repositoryRoot.length + 1)}`)
}

function listPackedFiles(): string[] {
    execFileSync("node", ["scripts/buildTokens.ts"], { cwd: repositoryRoot })
    const output = execFileSync("npm", ["pack", "--dry-run", "--json"], {
        cwd: repositoryRoot,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
    })
    const reports: { files: { path: string }[] }[] = JSON.parse(output)
    return reports[0]!.files.map((file) => file.path).sort()
}

describe("conteúdo do pacote", () => {
    it("publica só a licença, os estilos dos tokens e as fontes com suas licenças", () => {
        const expected = ["LICENSE", "package.json", "dist/tokens.css", ...listFontFiles()].sort()

        assert.deepStrictEqual(listPackedFiles(), expected)
    })

    it("fica marcado como privado, com nome, licença e versão mínima do Node definidos", () => {
        const manifest = JSON.parse(readFileSync(join(repositoryRoot, "package.json"), "utf8"))

        assert.equal(manifest.private, true)
        assert.equal(manifest.name, "@felipe-sant/ui-kit")
        assert.equal(manifest.version, "1.0.0")
        assert.equal(manifest.license, "MIT")
        assert.equal(manifest.engines.node, "^22.22.2 || >=24.15.0")
    })
})
