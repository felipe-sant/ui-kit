import assert from "node:assert/strict"
import { describe, it } from "node:test"
import type DesignTokens from "#src/tokens/types/DesignTokens.ts"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const createTokens = (overrides: DesignTokens = {}): DesignTokens => ({
    color: {
        tokens: [
            { name: "bg-page", value: { light: "#fbf9f5", dark: "#191919" } },
            { name: "brand-primary", value: { light: "#ffcc00", dark: "#ffcc00" } }
        ]
    },
    type: {
        families: {
            heading: '"Bricolage Grotesque", system-ui, sans-serif',
            body: '"IBM Plex Sans", system-ui, sans-serif'
        },
        groups: [
            {
                name: "Titulos",
                family: "heading",
                styles: [
                    {
                        name: "h1",
                        fontSize: "2.5rem",
                        lineHeight: "1.1",
                        fontWeight: 700,
                        letterSpacing: "-0.025em"
                    },
                    { name: "h4", fontSize: "1rem", lineHeight: "1.4", fontWeight: 700 }
                ]
            }
        ]
    },
    spacing: { tokens: [{ name: "space-1", value: "0.25rem" }] },
    radius: { tokens: [{ name: "radius", value: "0.3rem" }] },
    shadow: {
        tokens: [
            {
                name: "shadow-modal",
                value: { light: "0 12px 32px rgba(32, 32, 32, 0.18)", dark: "0 12px 32px rgba(0, 0, 0, 0.4)" }
            }
        ]
    },
    ...overrides
})

const blockOf = (css: string, selector: string): string => {
    const start = css.indexOf(`${selector} {`)
    assert.notEqual(start, -1, `bloco ${selector} não encontrado`)
    return css.slice(start, css.indexOf("}", start))
}

describe("buildTokensCss", () => {
    it("coloca o valor do tema claro na raiz", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, ":root"), /--bg-page: #fbf9f5;/)
    })

    it("coloca o valor do tema escuro quando o atributo de tema pede escuro", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, ':root[data-theme="dark"]'), /--bg-page: #191919;/)
    })

    it("aplica o tema escuro pela preferência do sistema quando o atributo não existe", () => {
        const css = buildTokensCss(createTokens())

        const mediaStart = css.indexOf("@media (prefers-color-scheme: dark)")
        assert.notEqual(mediaStart, -1)
        const mediaBlock = css.slice(mediaStart)
        assert.match(blockOf(mediaBlock, ':root:not([data-theme="light"])'), /--bg-page: #191919;/)
    })

    it("não aplica o tema escuro pela preferência do sistema quando o atributo pede claro", () => {
        const css = buildTokensCss(createTokens())

        const mediaBlock = css.slice(css.indexOf("@media (prefers-color-scheme: dark)"))
        assert.match(mediaBlock, /:root:not\(\[data-theme="light"\]\)/)
        assert.doesNotMatch(mediaBlock, /:root \{/)
    })

    it("não repete no tema escuro o token que vale igual nos dois temas", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, ":root"), /--brand-primary: #ffcc00;/)
        assert.doesNotMatch(blockOf(css, ':root[data-theme="dark"]'), /--brand-primary/)
    })

    it("troca a sombra por tema", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, ":root"), /--shadow-modal: 0 12px 32px rgba\(32, 32, 32, 0\.18\);/)
        assert.match(blockOf(css, ':root[data-theme="dark"]'), /--shadow-modal: 0 12px 32px rgba\(0, 0, 0, 0\.4\);/)
    })

    it("gera as famílias de fonte com o nome que os componentes usam", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, ":root"), /--font-heading: "Bricolage Grotesque", system-ui, sans-serif;/)
        assert.match(blockOf(css, ":root"), /--font-body: "IBM Plex Sans", system-ui, sans-serif;/)
    })

    it("gera tamanho, linha, peso e espaçamento de letras de cada estilo de texto", () => {
        const css = buildTokensCss(createTokens())
        const root = blockOf(css, ":root")

        assert.match(root, /--font-size-h1: 2\.5rem;/)
        assert.match(root, /--line-height-h1: 1\.1;/)
        assert.match(root, /--font-weight-h1: 700;/)
        assert.match(root, /--letter-spacing-h1: -0\.025em;/)
    })

    it("omite o espaçamento de letras quando o estilo não define", () => {
        const css = buildTokensCss(createTokens())

        assert.doesNotMatch(css, /--letter-spacing-h4/)
    })

    it("gera espaço e raio", () => {
        const css = buildTokensCss(createTokens())
        const root = blockOf(css, ":root")

        assert.match(root, /--space-1: 0\.25rem;/)
        assert.match(root, /--radius: 0\.3rem;/)
    })

    it("recusa o token de cor sem valor para o tema escuro", () => {
        const tokens = createTokens({
            color: { tokens: [{ name: "bg-page", value: { light: "#fbf9f5" } }] }
        })

        assert.throws(() => buildTokensCss(tokens), /bg-page.*dark/)
    })

    it("recusa o token de cor sem valor para o tema claro", () => {
        const tokens = createTokens({
            color: { tokens: [{ name: "bg-page", value: { dark: "#191919" } }] }
        })

        assert.throws(() => buildTokensCss(tokens), /bg-page.*light/)
    })

    it("recusa nomes de token repetidos", () => {
        const tokens = createTokens({
            spacing: {
                tokens: [
                    { name: "space-1", value: "0.25rem" },
                    { name: "space-1", value: "0.5rem" }
                ]
            }
        })

        assert.throws(() => buildTokensCss(tokens), /space-1/)
    })

    it("não gera bloco escuro quando nenhum token muda de tema", () => {
        const tokens = createTokens({
            color: { tokens: [{ name: "brand-primary", value: { light: "#ffcc00", dark: "#ffcc00" } }] },
            shadow: { tokens: [] }
        })

        const css = buildTokensCss(tokens)

        assert.doesNotMatch(css, /data-theme="dark"/)
        assert.doesNotMatch(css, /prefers-color-scheme/)
    })
})

describe("tokens.json do design system", () => {
    const tokens = designSystemTokens

    it("gera uma variável para cada papel de cor", () => {
        const css = buildTokensCss(tokens)

        for (const token of tokens.color.tokens) {
            assert.ok(css.includes(`--${token.name}:`), `falta --${token.name}`)
        }
    })

    it("guarda todos os tamanhos de texto em rem", () => {
        const sizes = tokens.type.groups.flatMap((group) => group.styles.map((style) => style.fontSize))

        for (const size of sizes) {
            assert.match(size, /rem$/)
        }
    })

    it("tem as três famílias de fonte que os componentes usam", () => {
        assert.deepEqual(Object.keys(tokens.type.families).sort(), ["body", "heading", "mono"])
    })
})
