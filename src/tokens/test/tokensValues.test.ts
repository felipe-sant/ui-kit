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

const colorTokens = designSystemTokens.color.tokens

const resolveColor = (name: string, theme: ThemeName): string => {
    const token = colorTokens.find((candidate) => candidate.name === name)
    assert.ok(token, `falta o token ${name}`)
    const referencedName = token.value[theme].match(/^var\(--([a-z0-9-]+)\)$/)?.[1]
    return referencedName ? resolveColor(referencedName, theme) : token.value[theme]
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

describe("tokens soltos de peso, espaçamento de letra e altura de linha", () => {
    const expectedLooseTokens = {
        "font-weight-regular": "400",
        "font-weight-medium": "500",
        "font-weight-semibold": "600",
        "font-weight-bold": "700",
        "letter-spacing-wide": "0.1em",
        "line-height-tight": "1.5"
    }

    for (const [name, value] of Object.entries(expectedLooseTokens)) {
        it(`o token ${name} vale ${value}`, () => {
            assert.ok(rootBlock.includes(declaration(name, value)))
        })
    }

    it("não entra token para o peso 800 solto nem para o fundo do rodapé", () => {
        assert.doesNotMatch(css, /--font-weight-black|--font-weight-extrabold|footer/)
    })

    it("os tokens soltos não mudam no tema escuro", () => {
        const darkBlock = blockOf(css, ':root[data-theme="dark"]')

        assert.doesNotMatch(darkBlock, /font-weight-(regular|medium|semibold|bold)|letter-spacing-wide|line-height-tight/)
    })

    it("cada token solto tem um texto de uso", () => {
        const looseTokens = [
            ...(designSystemTokens.fontWeight?.tokens ?? []),
            ...(designSystemTokens.letterSpacing?.tokens ?? []),
            ...(designSystemTokens.lineHeight?.tokens ?? [])
        ]

        assert.equal(looseTokens.length, Object.keys(expectedLooseTokens).length)
        for (const token of looseTokens) {
            assert.ok(token.usage && token.usage.trim() !== "", token.name)
        }
    })
})

describe("pesos e espaçamentos dos papéis de texto", () => {
    const expectedRoleWeights = {
        display: "800",
        h1: "700",
        h2: "700",
        h3: "700",
        h4: "700",
        "body-lg": "400",
        body: "400",
        "body-sm": "400",
        caption: "400",
        label: "500",
        chip: "500"
    }

    for (const [role, weight] of Object.entries(expectedRoleWeights)) {
        it(`o papel ${role} mantém o peso ${weight}`, () => {
            assert.ok(rootBlock.includes(declaration(`font-weight-${role}`, weight)))
        })
    }

    it("o espaçamento do rótulo continua 0,08em", () => {
        assert.ok(rootBlock.includes(declaration("letter-spacing-label", "0.08em")))
    })

    it("a altura de linha de cada papel de texto continua como antes", () => {
        const expectedLineHeights = { "body-sm": "1.5", caption: "1.5", label: "1.5", chip: "1.5", body: "1.65" }

        for (const [role, lineHeight] of Object.entries(expectedLineHeights)) {
            assert.ok(rootBlock.includes(declaration(`line-height-${role}`, lineHeight)), role)
        }
    })
})

describe("chip", () => {
    it("o chip tem o texto em 0,75rem", () => {
        assert.ok(rootBlock.includes(declaration("font-size-chip", "0.75rem")))
    })

    it("o chip mantém a altura de linha, o peso e o espaçamento de letra de antes", () => {
        assert.ok(rootBlock.includes(declaration("line-height-chip", "1.5")))
        assert.ok(rootBlock.includes(declaration("font-weight-chip", "500")))
        assert.ok(rootBlock.includes(declaration("letter-spacing-chip", "0.08em")))
    })
})

describe("títulos fluidos", () => {
    const PIXELS_PER_REM = 16
    const SIZE_TOLERANCE_PIXELS = 0.05
    const MAXIMUM_TO_MINIMUM_RATIO = 2.5

    const expectedTitles = {
        display: {
            declaration: "clamp(2.5rem, 6vw, 3.5rem)",
            minimum: 40,
            maximum: 56,
            points: [
                [320, 40],
                [360, 40],
                [666.67, 40],
                [800, 48],
                [933.33, 56],
                [1200, 56],
                [1920, 56]
            ]
        },
        h1: {
            declaration: "clamp(1.875rem, 4vw, 2.5rem)",
            minimum: 30,
            maximum: 40,
            points: [
                [320, 30],
                [360, 30],
                [750, 30],
                [875, 35],
                [1000, 40],
                [1200, 40],
                [1920, 40]
            ]
        },
        h2: {
            declaration: "clamp(1.5rem, 3vw, 1.75rem)",
            minimum: 24,
            maximum: 28,
            points: [
                [320, 24],
                [360, 24],
                [800, 24],
                [866.67, 26],
                [933.33, 28],
                [1200, 28],
                [1920, 28]
            ]
        }
    }

    const generatedValueOf = (title: string): string => {
        const match = new RegExp(`--font-size-${title}: ([^;]+);`).exec(rootBlock)
        assert.ok(match?.[1], `--font-size-${title} não encontrado`)
        return match[1]
    }

    const maximumToMinimumRatio = (declarationValue: string): number => {
        const parts = /^clamp\(([\d.]+)rem, ([\d.]+)vw, ([\d.]+)rem\)$/.exec(declarationValue)
        assert.ok(parts, declarationValue)
        return Number(parts[3]) / Number(parts[1])
    }

    const sizeAt = (declarationValue: string, viewportWidth: number): number => {
        const parts = /^clamp\(([\d.]+)rem, ([\d.]+)vw, ([\d.]+)rem\)$/.exec(declarationValue)
        assert.ok(parts, declarationValue)
        const [minimum, slope, maximum] = parts.slice(1).map(Number)
        assert.ok(minimum !== undefined && slope !== undefined && maximum !== undefined)
        return Math.min(maximum * PIXELS_PER_REM, Math.max(minimum * PIXELS_PER_REM, (slope / 100) * viewportWidth))
    }

    for (const [title, expected] of Object.entries(expectedTitles)) {
        it(`o título ${title} varia de ${expected.minimum}px a ${expected.maximum}px com a largura da tela`, () => {
            assert.ok(rootBlock.includes(declaration(`font-size-${title}`, expected.declaration)))
        })

        it(`o título ${title} fica no mínimo, cresce e para no máximo nos pontos certos`, () => {
            for (const [viewportWidth, size] of expected.points) {
                assert.ok(viewportWidth !== undefined && size !== undefined)
                const actual = sizeAt(generatedValueOf(title), viewportWidth)
                assert.ok(Math.abs(actual - size) <= SIZE_TOLERANCE_PIXELS, `${title} em ${viewportWidth}px: ${actual}px, esperado ${size}px`)
            }
        })

        it(`o máximo do título ${title} é no máximo 2,5 vezes o mínimo`, () => {
            assert.ok(maximumToMinimumRatio(generatedValueOf(title)) <= MAXIMUM_TO_MINIMUM_RATIO)
        })
    }

    it("a razão entre máximo e mínimo é lida do valor gerado e recusa razão maior que 2,5", () => {
        assert.ok(maximumToMinimumRatio("clamp(1rem, 5vw, 2.5rem)") <= MAXIMUM_TO_MINIMUM_RATIO)
        assert.ok(maximumToMinimumRatio("clamp(1rem, 5vw, 2.6rem)") > MAXIMUM_TO_MINIMUM_RATIO)
    })

    it("o título h3 e o corpo de texto não ficam fluidos", () => {
        assert.ok(rootBlock.includes(declaration("font-size-h3", "1.25rem")))
        assert.ok(rootBlock.includes(declaration("font-size-body", "1rem")))
    })

    it("a altura de linha, o peso e o espaçamento dos três títulos continuam como antes", () => {
        const expectedStyles = { display: ["1.02", "800", "-0.03em"], h1: ["1.1", "700", "-0.025em"], h2: ["1.2", "700", "-0.02em"] }

        for (const [title, [lineHeight, weight, spacing]] of Object.entries(expectedStyles)) {
            assert.ok(lineHeight !== undefined && weight !== undefined && spacing !== undefined)
            assert.ok(rootBlock.includes(declaration(`line-height-${title}`, lineHeight)), title)
            assert.ok(rootBlock.includes(declaration(`font-weight-${title}`, weight)), title)
            assert.ok(rootBlock.includes(declaration(`letter-spacing-${title}`, spacing)), title)
        }
    })
})
