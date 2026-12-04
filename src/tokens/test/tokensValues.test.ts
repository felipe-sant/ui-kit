import assert from "node:assert/strict"
import { describe, it } from "node:test"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const css = buildTokensCss(designSystemTokens)

const blockOf = (source: string, selector: string): string => {
    const start = source.indexOf(`${selector} {`)
    assert.notEqual(start, -1, `bloco ${selector} não encontrado`)
    return source.slice(start, source.indexOf("}", start))
}

const rootBlock = blockOf(css, ":root")
const reducedAttributeBlock = blockOf(css, ':root[data-motion="reduced"]')
const reducedPreferenceBlock = blockOf(
    css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)")),
    ":root:not([data-motion])"
)

const declaration = (name: string, value: string): string => `--${name}: ${value};`

const expectedMotion = {
    ease: "cubic-bezier(0.2, 0, 0.2, 1)",
    "dur-fast": "120ms",
    "dur-base": "180ms",
    "dur-slow": "320ms",
    "dur-shimmer": "1.4s",
    "dur-spin": "700ms",
    "dur-page": "150ms",
    stagger: "60ms",
    "press-scale": "0.97"
}

const expectedReducedMotion = {
    "dur-fast": "0ms",
    "dur-base": "0ms",
    "dur-slow": "0ms",
    "dur-shimmer": "0ms",
    "dur-spin": "0ms",
    "dur-page": "0ms",
    stagger: "0ms",
    "press-scale": "1"
}

describe("tokens de movimento", () => {
    for (const [name, value] of Object.entries(expectedMotion)) {
        it(`${name} vale ${value} no tema claro por padrão`, () => {
            assert.ok(rootBlock.includes(declaration(name, value)), `falta ${declaration(name, value)}`)
        })
    }

    it("não entra token para a duração do letreiro", () => {
        assert.doesNotMatch(css, /--dur-marquee/)
    })

    for (const [name, value] of Object.entries(expectedReducedMotion)) {
        it(`${name} vale ${value} quando a página marca o movimento reduzido`, () => {
            assert.ok(reducedAttributeBlock.includes(declaration(name, value)), `falta ${declaration(name, value)}`)
        })

        it(`${name} vale ${value} quando o sistema pede menos movimento e a página não tem o atributo`, () => {
            assert.ok(reducedPreferenceBlock.includes(declaration(name, value)), `falta ${declaration(name, value)}`)
        })
    }

    it("a curva não muda com movimento reduzido", () => {
        assert.doesNotMatch(reducedAttributeBlock, /--ease/)
        assert.doesNotMatch(reducedPreferenceBlock, /--ease/)
    })
})

describe("tokens de layout", () => {
    const expectedLayout = {
        "container-max": "73.75rem",
        "header-height": "4rem",
        measure: "34rem",
        "pad-page": "clamp(1.25rem, 4vw, 3rem)",
        "pad-card": "clamp(1.25rem, 3vw, 2.125rem)",
        "border-width": "1px",
        "border-width-active": "2px",
        "ratio-media": "16 / 9"
    }

    for (const [name, value] of Object.entries(expectedLayout)) {
        it(`${name} vale ${value}`, () => {
            assert.ok(rootBlock.includes(declaration(name, value)), `falta ${declaration(name, value)}`)
        })
    }

    it("o afastamento do anel de foco vale 2px", () => {
        assert.ok(rootBlock.includes(declaration("focus-offset", "2px")))
    })

    it("o espaço vertical de controle aponta para o espaço de 0,75rem que já existe", () => {
        assert.ok(rootBlock.includes(declaration("pad-control-y", "var(--space-3)")))
        assert.ok(rootBlock.includes(declaration("space-3", "0.75rem")))
    })

    it("o espaço horizontal de controle aponta para o espaço de 1,25rem que já existe", () => {
        assert.ok(rootBlock.includes(declaration("pad-control-x", "var(--space-5)")))
        assert.ok(rootBlock.includes(declaration("space-5", "1.25rem")))
    })
})

describe("degradê e fundo da marca", () => {
    it("o degradê da marca é vertical, do âmbar principal ao âmbar variante", () => {
        assert.ok(
            rootBlock.includes(
                declaration("brand-gradient", "linear-gradient(180deg, var(--brand-primary), var(--brand-variant))")
            )
        )
    })

    it("o degradê da marca vale igual nos dois temas", () => {
        assert.doesNotMatch(blockOf(css, ':root[data-theme="dark"]'), /--brand-gradient/)
    })

    it("não entra token de fundo da marca além da faixa escura que já existe", () => {
        const names = designSystemTokens.color.tokens.map((token) => token.name)

        assert.ok(names.includes("surface-chrome"))
        assert.deepEqual(
            names.filter((name) => /^(brand-bg|bg-brand|brand-surface|brand-background)$/.test(name)),
            []
        )
    })
})

type ThemeName = "light" | "dark"

const colorTokens = designSystemTokens.color.tokens as { name: string; value: Record<ThemeName, string> }[]

const resolveColor = (name: string, theme: ThemeName): string => {
    const token = colorTokens.find((candidate) => candidate.name === name)
    assert.ok(token, `falta o token ${name}`)
    const reference = token.value[theme].match(/^var\(--([a-z0-9-]+)\)$/)
    return reference ? resolveColor(reference[1] as string, theme) : token.value[theme]
}

const luminanceOf = (hex: string): number => {
    const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255)
    const [red, green, blue] = channels.map((channel) =>
        channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    ) as [number, number, number]
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

const contrastBetween = (first: string, second: string): number => {
    const [lighter, darker] = [luminanceOf(first), luminanceOf(second)].sort((a, b) => b - a) as [number, number]
    return (lighter + 0.05) / (darker + 0.05)
}

const MINIMUM_TEXT_CONTRAST = 4.5
const THEMES: ThemeName[] = ["light", "dark"]

const codeTextNames = [
    "code-text",
    "code-comment",
    "code-keyword",
    "code-string",
    "code-number",
    "code-function",
    "code-type"
]

const expectedCodeColors: Record<string, Record<ThemeName, string>> = {
    "code-bg": { light: "#f3f0ea", dark: "#141210" },
    "code-text": { light: "#202020", dark: "#f2eee7" },
    "code-comment": { light: "#6e6a64", dark: "#8e8981" },
    "code-keyword": { light: "#af2472", dark: "#f38bc4" },
    "code-string": { light: "#0f7538", dark: "#7fcb8f" },
    "code-number": { light: "#ac3a0a", dark: "#f2a272" },
    "code-function": { light: "#1560bc", dark: "#7fb4f0" },
    "code-type": { light: "#6d3fc0", dark: "#b9a2f2" }
}

describe("cores de código", () => {
    for (const theme of THEMES) {
        for (const [name, values] of Object.entries(expectedCodeColors)) {
            it(`${name} vale ${values[theme]} no tema ${theme}`, () => {
                assert.equal(resolveColor(name, theme).toLowerCase(), values[theme])
            })
        }

        for (const name of codeTextNames) {
            it(`${name} passa 4,5:1 sobre o fundo de código no tema ${theme}`, () => {
                const ratio = contrastBetween(resolveColor(name, theme), resolveColor("code-bg", theme))

                assert.ok(ratio >= MINIMUM_TEXT_CONTRAST, `${name} ${theme}: ${ratio.toFixed(2)}:1`)
            })
        }
    }

    it("as cores de código aparecem no tema claro e no escuro", () => {
        const darkBlock = blockOf(css, ':root[data-theme="dark"]')

        assert.ok(rootBlock.includes("--code-comment: #6e6a64;"))
        assert.ok(darkBlock.includes("--code-comment: #8e8981;"))
    })
})
