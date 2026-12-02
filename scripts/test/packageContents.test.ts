import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

const repositoryRoot = join(import.meta.dirname, "..", "..")
const filesIgnoredByNpm = [".DS_Store"]

function listFontFiles(): string[] {
    return readdirSync(join(repositoryRoot, "fonts"), { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && !filesIgnoredByNpm.includes(entry.name))
        .map((entry) => join(entry.parentPath, entry.name).slice(repositoryRoot.length + 1))
}

function listDeclarationFiles(): string[] {
    return readdirSync(join(repositoryRoot, "dist"), { recursive: true, encoding: "utf8" })
        .filter((file) => file.endsWith(".d.ts"))
        .map((file) => join("dist", file))
}

function buildAndListPackedFiles(): string[] {
    execFileSync("node", ["scripts/build.ts"], { cwd: repositoryRoot })
    return listPackedFiles()
}

function listPackedFiles(): string[] {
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
        const packed = buildAndListPackedFiles()
        const expected = [
            "LICENSE",
            "package.json",
            "dist/index.js",
            "dist/components.css",
            "dist/tokens.css",
            ...listFontFiles(),
            ...listDeclarationFiles(),
        ].sort()

        assert.deepStrictEqual(packed, expected)
    })

    it("publica os tipos de componentes em subpastas, mas não o catálogo", () => {
        const probeFolder = join(repositoryRoot, "dist", "probe-components")
        const catalogFolder = join(repositoryRoot, "dist", "catalog")
        const catalogFolderExisted = existsSync(catalogFolder)
        const catalogProbe = join(catalogFolder, "catalog-probe.html")
        mkdirSync(probeFolder, { recursive: true })
        mkdirSync(catalogFolder, { recursive: true })
        writeFileSync(join(probeFolder, "Probe.d.ts"), "export {}\n")
        writeFileSync(catalogProbe, "<!doctype html>\n")
        try {
            const packed = listPackedFiles()

            assert.ok(packed.includes("dist/probe-components/Probe.d.ts"))
            assert.deepEqual(packed.filter((file) => file.startsWith("dist/catalog")), [])
        } finally {
            rmSync(probeFolder, { recursive: true, force: true })
            rmSync(catalogProbe, { force: true })
            if (!catalogFolderExisted) {
                rmSync(catalogFolder, { recursive: true, force: true })
            }
        }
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
