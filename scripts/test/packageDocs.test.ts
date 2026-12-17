import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

const repositoryRoot = join(import.meta.dirname, "..", "..")
const manifest = JSON.parse(readFileSync(join(repositoryRoot, "package.json"), "utf8"))
const guide = readFileSync(join(repositoryRoot, "README.md"), "utf8")
const changelog = readFileSync(join(repositoryRoot, "CHANGELOG.md"), "utf8")

const guideSections = ["Instalação", "Requisitos", "Estilos e ordem de importação", "Tokens", "Fontes", "Componentes", "Markdown opcional", "Licenças"]
const styleImports = ["tokens.css", "fonts.css", "base.css", "components.css", "markdown.css"].map((file) => `@felipe-sant/ui-kit/${file}`)
const markdownLibraries = ["react-markdown", "remark-gfm", "rehype-slug", "rehype-autolink-headings", "rehype-highlight"]
const credentialPattern = /(_authToken|npm_[A-Za-z0-9]{20,}|NPM_TOKEN|npm login)/

function readSection(heading: string): string {
    const sections = guide.split(/^## /m).slice(1)
    const section = sections.find((candidate) => candidate.startsWith(`${heading}\n`))
    assert.ok(section, `falta a seção ${heading}`)
    return section
}

describe("guia de uso", () => {
    it("tem as oito seções, nesta ordem", () => {
        const headings = [...guide.matchAll(/^## (.+)$/gm)].map((match) => match[1])

        assert.deepStrictEqual(headings, guideSections)
    })

    it("mostra a instalação com a etiqueta next", () => {
        assert.match(readSection("Instalação"), /npm install @felipe-sant\/ui-kit@next/)
    })

    it("pede React 19 e a versão mínima do Node do pacote", () => {
        const requirements = readSection("Requisitos")

        assert.match(requirements, /React 19/)
        assert.ok(requirements.includes(manifest.engines.node))
    })

    it("lista as cinco importações de estilo na ordem certa", () => {
        const positions = styleImports.map((specifier) => readSection("Estilos e ordem de importação").indexOf(specifier))

        assert.ok(positions.every((position) => position >= 0), "falta uma importação")
        assert.deepStrictEqual(positions, [...positions].sort((first, second) => first - second))
    })

    it("lista os cinco pacotes opcionais do Markdown", () => {
        const markdownSection = readSection("Markdown opcional")

        for (const library of markdownLibraries) {
            assert.ok(markdownSection.includes(library), library)
        }
    })

    it("avisa que só funciona com módulos modernos e que a versão estável ainda não saiu", () => {
        assert.match(guide, /require/)
        assert.match(guide, /versão estável ainda não saiu/)
    })

    it("não traz credencial nem instrução de guardar credencial", () => {
        assert.doesNotMatch(guide, credentialPattern)
    })
})

describe("histórico de mudanças", () => {
    it("tem a entrada da versão do pacote", () => {
        assert.match(changelog, new RegExp(`^## ${manifest.version.replaceAll(".", "\\.")} - \\d{4}-\\d{2}-\\d{2}$`, "m"))
    })

    it("não traz credencial", () => {
        assert.doesNotMatch(changelog, credentialPattern)
    })
})
