import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

const repositoryRoot = join(import.meta.dirname, "..", "..")
const filesIgnoredByNpm = [".DS_Store"]

function listFontFiles(): string[] {
    return readdirSync(join(repositoryRoot, "fonts"), { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && !filesIgnoredByNpm.includes(entry.name))
        .map((entry) => join(entry.parentPath, entry.name).slice(repositoryRoot.length + 1))
}

function listPackedFiles(): string[] {
    execFileSync("node", ["scripts/build.ts"], { cwd: repositoryRoot })
    const output = execFileSync("npm", ["pack", "--dry-run", "--json"], {
        cwd: repositoryRoot,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
    })
    const reports: { files: { path: string }[] }[] = JSON.parse(output)
    return reports[0]!.files.map((file) => file.path).sort()
}

describe("conteúdo do pacote", () => {
    it("publica a licença, a biblioteca, os tipos, os estilos e as fontes com suas licenças", () => {
        const expected = [
            "LICENSE",
            "package.json",
            "dist/index.js",
            "dist/index.d.ts",
            "dist/components.css",
            "dist/tokens.css",
            ...listFontFiles(),
        ].sort()

        assert.deepStrictEqual(listPackedFiles(), expected)
    })

    const manifest = JSON.parse(readFileSync(join(repositoryRoot, "package.json"), "utf8"))

    it("fica marcado como privado", () => {
        assert.equal(manifest.private, true)
    })

    it("usa o nome do pacote com escopo", () => {
        assert.equal(manifest.name, "@felipe-sant/ui-kit")
    })

    it("mantém a versão atual", () => {
        assert.equal(manifest.version, "1.0.0")
    })

    it("declara a licença MIT", () => {
        assert.equal(manifest.license, "MIT")
    })

    it("declara a versão mínima do Node do desenvolvimento", () => {
        assert.equal(manifest.engines.node, "^22.22.2 || >=24.15.0")
    })
})
