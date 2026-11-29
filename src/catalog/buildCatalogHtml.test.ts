import assert from "node:assert/strict"
import { describe, it } from "node:test"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }
import buildCatalogHtml from "./buildCatalogHtml.ts"
import type DesignTokens from "../tokens/types/DesignTokens.ts"

const createTokens = (overrides: DesignTokens = {}): DesignTokens => ({
    color: {
        tokens: [
            { name: "bg-page", usage: "Fundo da página", value: { light: "#fbf9f5", dark: "#191919" } },
            { name: "bg-raised", usage: "Superfície elevada", value: { light: "#f3f0ea", dark: "#242422" } },
            { name: "text-body", usage: "Texto corrido", value: { light: "#4a4643", dark: "#c9c4bc" } }
        ]
    },
    type: {
        families: { heading: '"Bricolage Grotesque", sans-serif' },
        groups: [
            {
                name: "Titulos",
                family: "heading",
                styles: [
                    {
                        name: "h1",
                        usage: "Título de página",
                        fontSize: "2.5rem",
                        lineHeight: "1.1",
                        fontWeight: 700,
                        letterSpacing: "-0.025em"
                    }
                ]
            }
        ]
    },
    spacing: { tokens: [{ name: "space-1", value: "0.25rem", usage: "Passo base" }] },
    radius: { tokens: [{ name: "radius", value: "0.3rem", usage: "Único raio" }] },
    shadow: {
        tokens: [{ name: "shadow-modal", usage: "Só no modal", value: { light: "0 1px 2px #000", dark: "0 1px 2px #111" } }]
    },
    ...overrides
})

describe("buildCatalogHtml", () => {
    it("gera um documento HTML completo em português", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /^<!doctype html>/i)
        assert.match(html, /<html lang="pt-BR"/)
    })

    it("liga os estilos dos tokens e os estilos do catálogo", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /<link rel="stylesheet" href="tokens\.css">/)
        assert.match(html, /<link rel="stylesheet" href="catalog\.css">/)
    })

    it("mostra cada cor com nome, valor nos dois temas e uso", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /--bg-page/)
        assert.match(html, /#fbf9f5/)
        assert.match(html, /#191919/)
        assert.match(html, /Fundo da página/)
    })

    it("pinta a amostra com a variável do token, para acompanhar o tema", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /background-color: var\(--bg-page\)/)
    })

    it("agrupa as cores com o nome do grupo em português", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, />Fundo</)
        assert.match(html, />Texto</)
    })

    it("usa o prefixo como nome do grupo quando não há tradução", () => {
        const tokens = createTokens({
            color: { tokens: [{ name: "inedito-um", usage: "x", value: { light: "#000", dark: "#111" } }] }
        })

        assert.match(buildCatalogHtml(tokens), />inedito</)
    })

    it("mostra cada estilo de texto com as variáveis de fonte do token", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /var\(--font-size-h1\)/)
        assert.match(html, /var\(--line-height-h1\)/)
        assert.match(html, /var\(--font-weight-h1\)/)
        assert.match(html, /var\(--letter-spacing-h1\)/)
        assert.match(html, /var\(--font-heading\)/)
    })

    it("não usa espaçamento de letras para o estilo que não define", () => {
        const tokens = createTokens({
            type: {
                families: { body: "sans-serif" },
                groups: [
                    {
                        name: "Corpo",
                        family: "body",
                        styles: [{ name: "body", usage: "x", fontSize: "1rem", lineHeight: "1.65", fontWeight: 400 }]
                    }
                ]
            }
        })

        assert.doesNotMatch(buildCatalogHtml(tokens), /letter-spacing-body/)
    })

    it("mostra espaço, raio e sombra", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /width: var\(--space-1\)/)
        assert.match(html, /border-radius: var\(--radius\)/)
        assert.match(html, /box-shadow: var\(--shadow-modal\)/)
    })

    it("oferece os três modos de tema: automático, claro e escuro", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /data-theme-choice="auto"/)
        assert.match(html, /data-theme-choice="light"/)
        assert.match(html, /data-theme-choice="dark"/)
    })

    it("escapa o texto vindo dos tokens", () => {
        const tokens = createTokens({
            color: {
                tokens: [
                    {
                        name: "bg-page",
                        usage: "<img src=x onerror=alert(1)>",
                        value: { light: "#fff", dark: "#000" }
                    }
                ]
            }
        })

        const html = buildCatalogHtml(tokens)

        assert.doesNotMatch(html, /<img src=x/)
        assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/)
    })

    it("gera a página sem seções vazias quando não há tokens", () => {
        const html = buildCatalogHtml({})

        assert.match(html, /<h1/)
        assert.doesNotMatch(html, /catalog-swatch/)
    })
})

describe("catálogo com o tokens.json do design system", () => {
    it("mostra uma amostra para cada papel de cor", () => {
        const html = buildCatalogHtml(designSystemTokens as DesignTokens)

        for (const token of designSystemTokens.color.tokens) {
            assert.ok(html.includes(`--${token.name}`), `falta --${token.name}`)
        }
    })
})
