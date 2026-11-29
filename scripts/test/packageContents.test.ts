import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { readdirSync } from "node:fs"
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
})
