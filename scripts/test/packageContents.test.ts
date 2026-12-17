import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { join, normalize, dirname } from "node:path"
import { describe, it } from "node:test"

const repositoryRoot = join(import.meta.dirname, "..", "..")
const filesIgnoredByNpm = [".DS_Store"]
const maximumUnpackedSizeInBytes = 400000
const credentialFileNames = [".npmrc", ".env"]
const markdownLibraries = ["react-markdown", "remark-gfm", "rehype-slug", "rehype-autolink-headings", "rehype-highlight"]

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

function readPackReport(): { files: { path: string }[]; unpackedSize: number } {
    const output = execFileSync("npm", ["pack", "--dry-run", "--json"], {
        cwd: repositoryRoot,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
    })
    const reports: { files: { path: string }[]; unpackedSize: number }[] = JSON.parse(output)
    const [report] = reports
    assert.ok(report, "o npm não devolveu o relatório do pacote")
    return report
}

function listPackedFiles(): string[] {
    return readPackReport().files.map((file) => file.path).sort()
}

function isCredentialFile(file: string): boolean {
    return credentialFileNames.some((name) => file === name || file.endsWith(`/${name}`) || file.startsWith(`${name}.`))
}

describe("conteúdo do pacote", () => {
    it("publica a licença, a biblioteca, os tipos, os estilos e as fontes com suas licenças", () => {
        const packed = buildAndListPackedFiles()
        const expected = [
            "LICENSE",
            "README.md",
            "CHANGELOG.md",
            "package.json",
            "dist/index.js",
            "dist/components.css",
            "dist/fonts.css",
            "dist/base.css",
            "dist/markdown.js",
            "dist/markdown.css",
            "dist/tokens.css",
            ...listFontFiles(),
            ...listDeclarationFiles(),
        ].sort()

        assert.deepStrictEqual(packed, expected)
    })

    it("o tamanho do pacote descompactado fica dentro do limite", () => {
        execFileSync("node", ["scripts/build.ts"], { cwd: repositoryRoot })

        assert.ok(readPackReport().unpackedSize <= maximumUnpackedSizeInBytes)
    })

    it("leva a licença MIT do projeto e a licença OFL de cada família de fonte", () => {
        const packed = buildAndListPackedFiles()
        const license = readFileSync(join(repositoryRoot, "LICENSE"), "utf8")

        assert.match(license, /^MIT License/)
        for (const family of ["bricolage-grotesque", "ibm-plex-mono", "ibm-plex-sans"]) {
            const licenseFile = `fonts/licenses/${family}-OFL.txt`
            assert.ok(packed.includes(licenseFile), licenseFile)
            assert.match(readFileSync(join(repositoryRoot, licenseFile), "utf8"), /SIL OPEN FONT LICENSE/)
        }
    })

    it("não leva arquivo de credencial nem de ambiente, e nenhum deles está no controle de versão", () => {
        const packed = buildAndListPackedFiles()
        const tracked = execFileSync("git", ["ls-files"], { cwd: repositoryRoot, encoding: "utf8" }).split("\n")

        assert.deepEqual(packed.filter(isCredentialFile), [])
        assert.deepEqual(tracked.filter(isCredentialFile), [])
    })

    it("cada arquivo de fonte declarado no arquivo de fontes está no pacote publicado", () => {
        const packed = buildAndListPackedFiles()
        const fontsCssPath = join("dist", "fonts.css")
        const fontsCss = readFileSync(join(repositoryRoot, fontsCssPath), "utf8")
        const declared = [...fontsCss.matchAll(/url\("([^"]+)"\)/g)].map(([, fontPath]) => {
            assert.ok(fontPath, "a declaração de fonte não tem caminho de arquivo")
            return normalize(join(dirname(fontsCssPath), fontPath))
        })

        assert.ok(declared.length > 0)
        assert.deepEqual(declared.filter((file) => !packed.includes(file)), [])
    })

    it("todo arquivo de fonte do pacote está declarado no arquivo de fontes", () => {
        buildAndListPackedFiles()
        const fontsCss = readFileSync(join(repositoryRoot, "dist", "fonts.css"), "utf8")
        const declared = [...fontsCss.matchAll(/url\("[^"]*\/([^"/]+)"\)/g)].map((match) => match[1])
        const shipped = listFontFiles()
            .filter((file) => file.endsWith(".woff2"))
            .map((file) => file.slice(file.lastIndexOf("/") + 1))

        assert.deepEqual([...declared].sort(), [...shipped].sort())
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

    it("o pacote não leva o código que dá vida ao catálogo", () => {
        const packed = buildAndListPackedFiles()
        const library = readFileSync(join(repositoryRoot, "dist", "index.js"), "utf8")

        assert.deepEqual(packed.filter((file) => file.endsWith("components.js")), [])
        assert.doesNotMatch(library, /data-component-sample|hydrateRoot/)
    })

    const manifest = JSON.parse(readFileSync(join(repositoryRoot, "package.json"), "utf8"))

    it("exporta o arquivo de base", () => {
        assert.equal(manifest.exports["./base.css"], "./dist/base.css")
        assert.ok(manifest.files.includes("dist/base.css"))
    })

    it("exporta o arquivo de fontes", () => {
        assert.equal(manifest.exports["./fonts.css"], "./dist/fonts.css")
        assert.ok(manifest.files.includes("dist/fonts.css"))
    })

    it("exporta a entrada do módulo de Markdown", () => {
        assert.deepStrictEqual(manifest.exports["./markdown"], { types: "./dist/markdown.d.ts", import: "./dist/markdown.js" })
    })

    it("exporta o arquivo de estilos do módulo de Markdown", () => {
        assert.equal(manifest.exports["./markdown.css"], "./dist/markdown.css")
    })

    it("publica a entrada, os tipos e os estilos do módulo de Markdown", () => {
        for (const file of ["dist/markdown.js", "dist/markdown.css"]) {
            assert.ok(manifest.files.includes(file), file)
        }
        assert.ok(manifest.files.includes("dist/**/*.d.ts"))
    })

    for (const library of markdownLibraries) {
        it(`${library} é dependência opcional de quem usa o kit, nunca obrigatória`, () => {
            assert.ok(manifest.peerDependencies[library], "falta em peerDependencies")
            assert.equal(manifest.peerDependenciesMeta?.[library]?.optional, true)
            assert.ok(manifest.devDependencies[library], "falta em devDependencies")
            assert.equal(manifest.dependencies?.[library], undefined)
        })
    }

    it("não está marcado como privado", () => {
        assert.equal(manifest.private, undefined)
    })

    it("publica só com a etiqueta next, nunca como latest", () => {
        assert.equal(manifest.publishConfig?.tag, "next")
    })

    it("publica o pacote com escopo como público", () => {
        assert.equal(manifest.publishConfig?.access, "public")
    })

    it("usa o nome do pacote com escopo", () => {
        assert.equal(manifest.name, "@felipe-sant/ui-kit")
    })

    it("está na pré-versão 1.1.0-rc.1", () => {
        assert.equal(manifest.version, "1.1.0-rc.1")
    })

    it("tem descrição, palavras-chave e autor", () => {
        assert.ok(manifest.description.trim().length > 0)
        assert.ok(manifest.keywords.length > 0)
        assert.ok(manifest.author.trim().length > 0)
    })

    it("o autor é só o nome, sem e-mail", () => {
        assert.doesNotMatch(manifest.author, /[@<>]/)
    })

    for (const library of ["react", "react-dom"]) {
        it(`${library} 19 é exigido de quem usa o kit`, () => {
            assert.equal(manifest.peerDependencies[library], "^19")
            assert.equal(manifest.peerDependenciesMeta?.[library], undefined)
        })
    }

    it("declara que só os estilos têm efeito colateral ao serem importados", () => {
        assert.deepStrictEqual(manifest.sideEffects, ["*.css"])
    })

    it("exporta só a importação de módulos modernos, sem require", () => {
        assert.deepStrictEqual(manifest.exports["."], { types: "./dist/index.d.ts", import: "./dist/index.js" })
        assert.equal(manifest.exports["./package.json"], undefined)
    })

    it("declara a licença MIT", () => {
        assert.equal(manifest.license, "MIT")
    })

    it("declara a versão mínima do Node do desenvolvimento", () => {
        assert.equal(manifest.engines.node, "^22.22.2 || >=24.15.0")
    })
})
