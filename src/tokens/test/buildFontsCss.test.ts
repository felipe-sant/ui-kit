import assert from "node:assert/strict"
import { describe, it } from "node:test"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }
import buildFontsCss from "#src/tokens/buildFontsCss.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"
import type DesignTokens from "#src/tokens/types/DesignTokens.ts"

const sampleTokens: DesignTokens = {
    type: {
        fonts: [
            { family: "Bricolage Grotesque", file: "fonts/bricolage.woff2", weight: "600 800", style: "normal" },
            { family: "IBM Plex Sans", file: "fonts/plex-sans-400.woff2", weight: "400", style: "normal" }
        ],
        fallbacks: [
            {
                family: "IBM Plex Sans Fallback",
                local: ["Arial", "Liberation Sans"],
                weight: "400",
                sizeAdjust: "99.68%",
                ascentOverride: "102.83%",
                descentOverride: "27.59%",
                lineGapOverride: "0%"
            }
        ]
    }
}

const faceBlocks = (css: string): string[] => css.split("@font-face").slice(1)

const declaredValue = (block: string, property: string): string | undefined =>
    block.match(new RegExp(`${property}: ([^;]+);`))?.[1]

describe("buildFontsCss", () => {
    it("declara uma fonte para cada arquivo da lista de fontes, no caminho recebido", () => {
        const css = buildFontsCss(sampleTokens, "../fonts")

        assert.ok(css.includes('src: url("../fonts/bricolage.woff2") format("woff2");'))
        assert.ok(css.includes('src: url("../fonts/plex-sans-400.woff2") format("woff2");'))
    })

    it("usa o caminho recebido para resolver os arquivos", () => {
        const css = buildFontsCss(sampleTokens, "./fonts")

        assert.ok(css.includes('url("./fonts/bricolage.woff2")'))
        assert.ok(!css.includes("../fonts/"))
    })

    it("escreve família, peso, estilo normal e troca imediata em cada fonte", () => {
        const [bricolage] = faceBlocks(buildFontsCss(sampleTokens, "../fonts"))

        assert.ok(bricolage, "falta a declaração da Bricolage Grotesque")
        assert.match(bricolage, /font-family: "Bricolage Grotesque";/)
        assert.match(bricolage, /font-weight: 600 800;/)
        assert.match(bricolage, /font-style: normal;/)
        assert.match(bricolage, /font-display: swap;/)
    })

    it("escreve a fonte de reserva com as fontes locais e as métricas", () => {
        const blocks = faceBlocks(buildFontsCss(sampleTokens, "../fonts"))
        const fallback = blocks.find((block) => block.includes("IBM Plex Sans Fallback"))

        assert.ok(fallback)
        assert.match(fallback, /src: local\("Arial"\), local\("Liberation Sans"\);/)
        assert.match(fallback, /font-weight: 400;/)
        assert.match(fallback, /size-adjust: 99\.68%;/)
        assert.match(fallback, /ascent-override: 102\.83%;/)
        assert.match(fallback, /descent-override: 27\.59%;/)
        assert.match(fallback, /line-gap-override: 0%;/)
    })

    it("não escreve fonte de reserva quando não há lista de reservas", () => {
        const css = buildFontsCss({ type: { fonts: sampleTokens.type?.fonts ?? [] } }, "../fonts")

        assert.doesNotMatch(css, /Fallback/)
    })
})

describe("fontes do design system", () => {
    const css = buildFontsCss(designSystemTokens, "../fonts")

    it("declara as 7 fontes do pacote", () => {
        const withFile = faceBlocks(css).filter((block) => block.includes("woff2"))

        assert.equal(withFile.length, 7)
    })

    it("declara a Bricolage Grotesque de 600 a 800", () => {
        const bricolage = faceBlocks(css).find((block) => block.includes('"Bricolage Grotesque"'))

        assert.ok(bricolage, "falta a declaração da Bricolage Grotesque")
        assert.match(bricolage, /font-weight: 600 800;/)
    })

    it("declara a reserva da IBM Plex Sans nos 4 pesos", () => {
        const fallbacks = faceBlocks(css).filter((block) => block.includes('"IBM Plex Sans Fallback"'))

        assert.deepEqual(
            fallbacks.map((block) => declaredValue(block, "font-weight")),
            ["400", "500", "600", "700"]
        )
    })

    it("a reserva usa a Arial regular nos pesos 400 e 500 e a Arial negrito nos pesos 600 e 700", () => {
        const fallbacks = faceBlocks(css).filter((block) => block.includes('"IBM Plex Sans Fallback"'))

        assert.deepEqual(
            fallbacks.map((block) => block.match(/local\("(Arial(?: Bold)?)"\)/)?.[1]),
            ["Arial", "Arial", "Arial Bold", "Arial Bold"]
        )
    })

    it("a reserva usa os ajustes de tamanho e de altura do portfólio", () => {
        const fallbacks = faceBlocks(css).filter((block) => block.includes('"IBM Plex Sans Fallback"'))
        const adjustments = fallbacks.map((block) => [
            declaredValue(block, "size-adjust"),
            declaredValue(block, "ascent-override"),
            declaredValue(block, "descent-override")
        ])

        assert.deepEqual(adjustments, [
            ["99.68%", "102.83%", "27.59%"],
            ["101.8%", "100.68%", "27.01%"],
            ["97.5%", "105.13%", "28.21%"],
            ["98.21%", "104.37%", "28%"]
        ])
    })

    it("a família do corpo lista a IBM Plex Sans, a reserva e as reservas genéricas, nesta ordem", () => {
        const tokensCss = buildTokensCss(designSystemTokens)

        assert.match(
            tokensCss,
            /--font-body: "IBM Plex Sans", "IBM Plex Sans Fallback", system-ui, sans-serif;/
        )
    })
})
