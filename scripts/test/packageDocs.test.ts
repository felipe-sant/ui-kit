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

    it("separa os estilos essenciais do base.css opcional e do markdown.css do módulo", () => {
        const styles = readSection("Estilos e ordem de importação")
        const lineAbout = (file: string) => styles.split("\n").find((line) => line.includes(file) && !line.startsWith("import"))

        assert.match(lineAbout("base.css") ?? "", /opcional/)
        assert.match(styles, /Sem o `base\.css`[^\n]*fonte padrão do navegador[^\n]*fundo não segue o tema/)
        assert.match(lineAbout("markdown.css") ?? "", /Markdown/)
        assert.match(styles, /essenciais[^\n]*tokens\.css[^\n]*fonts\.css[^\n]*components\.css/)
    })

    it("avisa que ThemeToggle e MotionToggle não guardam a escolha e que o tema sem piscar pede script próprio", () => {
        const components = readSection("Componentes")

        assert.match(components, /ThemeToggle/)
        assert.match(components, /MotionToggle/)
        assert.match(components, /não guardam a escolha/)
        assert.match(components, /script próprio/)
    })

    it("explica o aviso TS2882 de importação de CSS e a saída com declaração de módulo", () => {
        const requirements = readSection("Requisitos")

        assert.match(requirements, /TS2882/)
        assert.match(requirements, /`nodenext` ou `bundler`, sem os tipos do Vite/)
        assert.match(requirements, /declare module "\*\.css"/)
    })

    it("traz um exemplo de uso com as propriedades obrigatórias reais do ThemeToggle", () => {
        const components = readSection("Componentes")
        const themeToggle = components.slice(components.indexOf("<ThemeToggle"))

        assert.match(components, /<Button[ >]/)
        for (const property of ["value=", "onChange=", "label=", "lightLabel=", "darkLabel=", "systemLabel="]) {
            assert.ok(themeToggle.includes(property), property)
        }
    })

    it("diz onde ver as propriedades de cada componente e aponta o script de tema da wiki", () => {
        const components = readSection("Componentes")

        assert.ok(components.includes("https://github.com/felipe-sant/ui-kit/wiki"))
        assert.ok(components.includes("https://github.com/felipe-sant/ui-kit/wiki/Componente-ThemeToggle"))
    })

    it("avisa que importar o Markdown sem os pacotes opcionais quebra em silêncio no empacotador", () => {
        const markdownSection = readSection("Markdown opcional")

        assert.ok(markdownSection.includes('Could not resolve "react-markdown"'))
        assert.match(markdownSection, /página abre em branco/)
    })

    it("explica os valores de data-motion e que os tipos pedem moduleResolution bundler ou nodenext", () => {
        const guideText = readSection("Tokens") + readSection("Requisitos")

        assert.match(guideText, /data-motion="reduced"/)
        assert.match(guideText, /data-motion="full"/)
        assert.match(guideText, /moduleResolution/)
        assert.match(guideText, /bundler/)
        assert.match(guideText, /nodenext/)
    })

    it("lista os cinco pacotes opcionais do Markdown", () => {
        const markdownSection = readSection("Markdown opcional")

        for (const library of markdownLibraries) {
            assert.ok(markdownSection.includes(library), library)
        }
    })

    it("avisa que só funciona com módulos modernos e que a versão estável ainda não saiu", () => {
        assert.match(readSection("Requisitos"), /não tem suporte a `require`/)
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
