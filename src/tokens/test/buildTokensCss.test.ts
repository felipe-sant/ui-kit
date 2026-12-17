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

    it("escreve os tokens soltos de peso, espaçamento de letra e altura de linha na raiz", () => {
        const tokens = createTokens({
            fontWeight: { tokens: [{ name: "font-weight-semibold", value: "600" }] },
            letterSpacing: { tokens: [{ name: "letter-spacing-wide", value: "0.1em" }] },
            lineHeight: { tokens: [{ name: "line-height-tight", value: "1.5" }] }
        })

        const root = blockOf(buildTokensCss(tokens), ":root")

        assert.match(root, /--font-weight-semibold: 600;/)
        assert.match(root, /--letter-spacing-wide: 0\.1em;/)
        assert.match(root, /--line-height-tight: 1\.5;/)
    })

    it("escreve os tokens soltos depois dos papéis de texto", () => {
        const tokens = createTokens({ fontWeight: { tokens: [{ name: "font-weight-bold", value: "700" }] } })

        const root = blockOf(buildTokensCss(tokens), ":root")

        assert.ok(root.indexOf("--line-height-h4") < root.indexOf("--font-weight-bold"))
    })

    it("não repete os tokens soltos no tema escuro", () => {
        const tokens = createTokens({
            fontWeight: { tokens: [{ name: "font-weight-semibold", value: "600" }] },
            letterSpacing: { tokens: [{ name: "letter-spacing-wide", value: "0.1em" }] },
            lineHeight: { tokens: [{ name: "line-height-tight", value: "1.5" }] }
        })
        const css = buildTokensCss(tokens)

        assert.doesNotMatch(blockOf(css, ':root[data-theme="dark"]'), /font-weight-semibold|letter-spacing-wide|line-height-tight/)
        assert.doesNotMatch(css.slice(css.indexOf("@media (prefers-color-scheme: dark)")), /font-weight-semibold|letter-spacing-wide|line-height-tight/)
    })

    it("falha quando um token solto repete o nome de um token de papel de texto", () => {
        const tokens = createTokens({ fontWeight: { tokens: [{ name: "font-weight-h1", value: "700" }] } })

        assert.throws(() => buildTokensCss(tokens), /font-weight-h1.*repetido/)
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

const createMotionTokens = (): DesignTokens => ({
    motion: {
        tokens: [
            { name: "ease", value: "cubic-bezier(0.2, 0, 0, 1)" },
            { name: "dur-fast", value: "120ms", reduced: "0ms" },
            { name: "press-scale", value: "0.97", reduced: "1" }
        ]
    },
    layout: { tokens: [{ name: "container-max", value: "73.75rem" }] },
    gradient: { tokens: [{ name: "brand-gradient", value: "linear-gradient(180deg, var(--brand-primary), var(--brand-variant))" }] }
})

describe("buildTokensCss com movimento, layout e degradê", () => {
    it("escreve o valor normal de movimento na raiz", () => {
        const css = buildTokensCss(createTokens(createMotionTokens()))

        assert.match(blockOf(css, ":root"), /--dur-fast: 120ms;/)
        assert.match(blockOf(css, ":root"), /--press-scale: 0\.97;/)
        assert.match(blockOf(css, ":root"), /--ease: cubic-bezier\(0\.2, 0, 0, 1\);/)
    })

    it("escreve o valor reduzido de movimento quando a página marca o movimento reduzido", () => {
        const css = buildTokensCss(createTokens(createMotionTokens()))
        const reduced = blockOf(css, ':root[data-motion="reduced"]')

        assert.match(reduced, /--dur-fast: 0ms;/)
        assert.match(reduced, /--press-scale: 1;/)
        assert.doesNotMatch(reduced, /--ease/)
    })

    it("escreve o valor reduzido pela preferência do sistema quando a página não tem o atributo de movimento", () => {
        const css = buildTokensCss(createTokens(createMotionTokens()))
        const mediaStart = css.indexOf("@media (prefers-reduced-motion: reduce)")
        assert.notEqual(mediaStart, -1)
        const mediaBlock = css.slice(mediaStart)

        assert.match(blockOf(mediaBlock, ":root:not([data-motion])"), /--dur-fast: 0ms;/)
        assert.match(blockOf(mediaBlock, ":root:not([data-motion])"), /--press-scale: 1;/)
    })

    it("não escreve bloco de movimento reduzido quando nenhum token tem valor reduzido", () => {
        const css = buildTokensCss(createTokens({ motion: { tokens: [{ name: "ease", value: "ease" }] } }))

        assert.doesNotMatch(css, /data-motion/)
        assert.doesNotMatch(css, /prefers-reduced-motion/)
    })

    it("escreve layout e degradê na raiz", () => {
        const css = buildTokensCss(createTokens(createMotionTokens()))

        assert.match(blockOf(css, ":root"), /--container-max: 73\.75rem;/)
        assert.match(blockOf(css, ":root"), /--brand-gradient: linear-gradient\(180deg, var\(--brand-primary\), var\(--brand-variant\)\);/)
    })

    it("recusa nome repetido entre as seções novas e as antigas", () => {
        const tokens = createTokens({
            ...createMotionTokens(),
            layout: { tokens: [{ name: "space-1", value: "1rem" }] }
        })

        assert.throws(() => buildTokensCss(tokens), /space-1/)
    })
})

describe("buildTokensCss com esquema de cor e faixa escura", () => {
    it("declara o esquema claro na raiz", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, ":root"), /color-scheme: light;/)
    })

    it("declara o esquema escuro quando o atributo de tema pede escuro", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, ':root[data-theme="dark"]'), /color-scheme: dark;/)
    })

    it("declara o esquema escuro pela preferência do sistema quando o atributo não pede claro", () => {
        const css = buildTokensCss(createTokens())
        const mediaBlock = css.slice(css.indexOf("@media (prefers-color-scheme: dark)"))

        assert.match(blockOf(mediaBlock, ':root:not([data-theme="light"])'), /color-scheme: dark;/)
    })

    it("não escreve o esquema de cor como variável", () => {
        const css = buildTokensCss(createTokens())

        assert.doesNotMatch(css, /--color-scheme/)
    })

    it("aponta o anel de foco para o âmbar variante dentro da faixa escura", () => {
        const css = buildTokensCss(createTokens())

        assert.match(blockOf(css, '[data-surface="band"]'), /--focus-ring: var\(--brand-variant\);/)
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

    it("guarda todos os tamanhos de texto em rem, os fluidos com mínimo e máximo em rem", () => {
        const sizes = tokens.type.groups.flatMap((group) => group.styles.map((style) => style.fontSize))
        const fixedSize = /^\d+(\.\d+)?rem$/
        const fluidSize = /^clamp\(\d+(\.\d+)?rem, \d+(\.\d+)?vw, \d+(\.\d+)?rem\)$/

        for (const size of sizes) {
            assert.ok(fixedSize.test(size) || fluidSize.test(size), size)
        }
    })

    it("tem as três famílias de fonte que os componentes usam", () => {
        assert.deepEqual(Object.keys(tokens.type.families).sort(), ["body", "heading", "mono"])
    })
})

const findColorToken = (name: string) => {
    const token = designSystemTokens.color.tokens.find((candidate) => candidate.name === name)
    assert.ok(token, `falta o token ${name}`)
    return token
}

const luminanceOf = (hex: string): number => {
    const linearChannelAt = (start: number): number => {
        const channel = parseInt(hex.slice(start, start + 2), 16) / 255
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * linearChannelAt(1) + 0.7152 * linearChannelAt(3) + 0.0722 * linearChannelAt(5)
}

const contrastBetween = (first: string, second: string): number => {
    const lighter = Math.max(luminanceOf(first), luminanceOf(second))
    const darker = Math.min(luminanceOf(first), luminanceOf(second))
    return (lighter + 0.05) / (darker + 0.05)
}

const themes: ("light" | "dark")[] = ["light", "dark"]
const MINIMUM_TEXT_CONTRAST = 4.5
const MINIMUM_CONTROL_CONTRAST = 3

describe("tons de texto fraco e borda forte", () => {
    it("o texto fraco do claro passa 4,5:1 sobre o fundo da página e sobre a superfície elevada", () => {
        const weak = findColorToken("text-weak").value.light

        assert.ok(contrastBetween(weak, findColorToken("bg-page").value.light) >= MINIMUM_TEXT_CONTRAST)
        assert.ok(contrastBetween(weak, findColorToken("bg-raised").value.light) >= MINIMUM_TEXT_CONTRAST)
    })

    it("o texto fraco do claro é mais fraco que o texto corrido", () => {
        const page = findColorToken("bg-page").value.light
        const weak = contrastBetween(findColorToken("text-weak").value.light, page)
        const body = contrastBetween(findColorToken("text-body").value.light, page)

        assert.ok(weak < body)
    })

    it("o texto fraco do claro usa o tom aprovado", () => {
        assert.equal(findColorToken("text-weak").value.light, "#565250")
    })

    it("a borda forte do escuro passa 3:1 sobre o fundo da página", () => {
        const strong = findColorToken("border-strong").value.dark

        assert.ok(contrastBetween(strong, findColorToken("bg-page").value.dark) >= MINIMUM_CONTROL_CONTRAST)
    })

    it("a borda forte do escuro é diferente da borda suave", () => {
        assert.notEqual(findColorToken("border-strong").value.dark, findColorToken("border-subtle").value.dark)
    })

    it("a borda forte do escuro usa o tom aprovado", () => {
        assert.equal(findColorToken("border-strong").value.dark, "#69655f")
    })

    it("o texto de uso do neutral-700 não diz mais que é o texto secundário", () => {
        assert.doesNotMatch(findColorToken("neutral-700").usage, /texto secundario/i)
    })

    it("o texto de uso da borda forte diz que é decorativa e não cita o botão secundário", () => {
        const usage = findColorToken("border-strong").usage

        assert.match(usage, /decorativa/i)
        assert.doesNotMatch(usage, /botao secundario/i)
    })

    it("o texto de uso da borda de controle cita o botão secundário e os 3:1 sobre bg-page", () => {
        const usage = findColorToken("border-control").usage

        assert.match(usage, /botao secundario/i)
        assert.match(usage, /3:1 sobre bg-page/)
    })
})

describe("tokens do Skeleton e do hover do botão principal", () => {
    const approvedValues = {
        "skeleton-base": { light: "#eae6df", dark: "#242422" },
        "skeleton-sheen": { light: "#f3f0ea", dark: "#302f2c" },
        "brand-hover-start": { light: "#f0c000", dark: "#d1a700" },
        "brand-hover-end": { light: "#e38800", dark: "#c67700" }
    }

    for (const [name, value] of Object.entries(approvedValues)) {
        it(`${name} existe nos dois temas com os valores aprovados`, () => {
            assert.deepEqual(findColorToken(name).value, value)
        })

        it(`${name} aparece no tema claro, no escuro pelo atributo e no escuro pela preferência do sistema`, () => {
            const css = buildTokensCss(designSystemTokens)
            const [lightBlock, ...darkBlocks] = css.split(/\n(?=:root\[data-theme="dark"\]|@media \(prefers-color-scheme)/)

            assert.ok(lightBlock, "falta o bloco do tema claro")
            assert.ok(lightBlock.includes(`--${name}: ${value.light};`))
            assert.equal(darkBlocks.length, 2)
            for (const block of darkBlocks) {
                assert.ok(block.includes(`--${name}: ${value.dark};`), block)
            }
        })
    }

    it("o texto sobre o hover do botão principal passa 4,5:1 nos dois temas", () => {
        const ink = findColorToken("brand-ink").value

        for (const theme of themes) {
            for (const name of ["brand-hover-start", "brand-hover-end"]) {
                assert.ok(contrastBetween(ink[theme], findColorToken(name).value[theme]) >= MINIMUM_TEXT_CONTRAST, `${name} ${theme}`)
            }
        }
    })
})
