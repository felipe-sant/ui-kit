import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { describe, it } from "node:test"
import axe from "axe-core"
import { JSDOM } from "jsdom"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }
import buildCatalogHtml from "#src/catalog/buildCatalogHtml.ts"
import type DesignTokens from "#src/tokens/types/DesignTokens.ts"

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

        assert.match(html, /<link rel="stylesheet" href="fonts\.css">/)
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

    it("reserva no cabeçalho o lugar do controle de tema do kit, no lugar dos botões antigos", () => {
        const html = buildCatalogHtml(createTokens(), [], [], '<div role="radiogroup"></div>')

        assert.match(html, /<div class="catalog-theme-toggle" data-component-sample="catalog-header-theme"><div role="radiogroup"><\/div><\/div>/)
        assert.doesNotMatch(html, /<button[^>]*data-theme-choice/)
    })

    it("põe o link de pular antes do controle de tema, como primeira parada do Tab", () => {
        const html = buildCatalogHtml(createTokens(), [], [], '<div role="radiogroup"></div>')
        const { document } = new JSDOM(html).window
        const focusable = [...document.body.querySelectorAll("a[href], button, [role=radio]")]
        const skipLink = document.body.querySelector("a.uk-skip-link")

        assert.ok(skipLink)
        assert.equal(focusable[0], skipLink)
        assert.equal(skipLink.getAttribute("href"), "#componentes")
        assert.equal(skipLink.textContent, "Pular para os componentes")
        const themeGroup = document.body.querySelector('[role="radiogroup"]')
        assert.ok(themeGroup)
        assert.ok(skipLink.compareDocumentPosition(themeGroup) & document.DOCUMENT_POSITION_FOLLOWING)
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
        const html = buildCatalogHtml(designSystemTokens)

        for (const token of designSystemTokens.color.tokens) {
            assert.ok(html.includes(`--${token.name}`), `falta --${token.name}`)
        }
    })
})

const INJECTED_MARKUP = `"><img src=x onerror=alert(1)><script id="pwn"></script>`

const countScripts = (html: string): number => new JSDOM(html).window.document.querySelectorAll("script").length

const assertNothingInjected = (html: string): void => {
    const { document } = new JSDOM(html).window
    assert.equal(document.querySelector("#pwn"), null)
    assert.equal(document.querySelector("img"), null)
    assert.equal(document.querySelector("[onerror]"), null)
    assert.equal(document.querySelectorAll("script").length, countScripts(buildCatalogHtml({})))
}

describe("buildCatalogHtml com texto malicioso nos tokens", () => {
    const sections: [string, DesignTokens][] = [
        [
            "cores",
            {
                color: {
                    tokens: [
                        { name: INJECTED_MARKUP, usage: INJECTED_MARKUP, value: { light: INJECTED_MARKUP, dark: INJECTED_MARKUP } }
                    ]
                }
            }
        ],
        [
            "tipografia",
            {
                type: {
                    groups: [
                        {
                            name: INJECTED_MARKUP,
                            family: INJECTED_MARKUP,
                            styles: [
                                {
                                    name: INJECTED_MARKUP,
                                    usage: INJECTED_MARKUP,
                                    fontSize: INJECTED_MARKUP,
                                    lineHeight: INJECTED_MARKUP,
                                    fontWeight: 400,
                                    letterSpacing: INJECTED_MARKUP
                                }
                            ]
                        }
                    ]
                }
            }
        ],
        ["espaço", { spacing: { tokens: [{ name: INJECTED_MARKUP, value: INJECTED_MARKUP, usage: INJECTED_MARKUP }] } }],
        ["raio", { radius: { tokens: [{ name: INJECTED_MARKUP, value: INJECTED_MARKUP, usage: INJECTED_MARKUP }] } }],
        [
            "sombra",
            {
                shadow: {
                    tokens: [
                        { name: INJECTED_MARKUP, usage: INJECTED_MARKUP, value: { light: INJECTED_MARKUP, dark: INJECTED_MARKUP } }
                    ]
                }
            }
        ]
    ]

    for (const [sectionName, tokens] of sections) {
        it(`não deixa o texto dos tokens de ${sectionName} virar código na página`, () => {
            assertNothingInjected(buildCatalogHtml(tokens))
        })
    }
})

describe("buildCatalogHtml com prefixos que coincidem com recursos do JavaScript", () => {
    it("usa o prefixo como nome do grupo em vez de quebrar", () => {
        const tokens: DesignTokens = {
            color: { tokens: [{ name: "constructor-um", usage: "x", value: { light: "#000", dark: "#111" } }] }
        }

        const html = buildCatalogHtml(tokens)

        assert.match(html, />constructor</)
    })
})

describe("script de tema da página gerada", () => {
    const openPage = (savedChoice?: string): JSDOM => {
        const html = buildCatalogHtml(createTokens())
        return new JSDOM(html, {
            url: "http://localhost/",
            runScripts: "dangerously",
            beforeParse(window) {
                if (savedChoice !== undefined) {
                    window.localStorage.setItem("ui-kit-catalog-theme", savedChoice)
                }
            }
        })
    }

    it("aplica a escolha salva ao abrir a página", () => {
        const { document } = openPage("dark").window

        assert.equal(document.documentElement.getAttribute("data-theme"), "dark")
    })

    it("aplica a escolha salva já no cabeçalho, antes de o corpo ser desenhado", () => {
        const html = buildCatalogHtml(createTokens())

        assert.ok(new JSDOM(html).window.document.head.querySelector("script"))
    })
})

describe("seção de ícones do catálogo", () => {
    const samples = [
        { name: "search", markup: '<svg width="24" height="24" aria-hidden="true"></svg>' },
        { name: "close", markup: '<svg width="24" height="24" aria-hidden="true"></svg>' }
    ]

    it("mostra cada ícone com o desenho e o nome ao lado", () => {
        const html = buildCatalogHtml(createTokens(), samples)

        assert.match(html, /<section id="icones"><h2 class="catalog-section-title">Ícones<\/h2>/)
        assert.match(html, /<svg width="24" height="24" aria-hidden="true"><\/svg>\s*<span class="catalog-icon-name">search<\/span>/)
        assert.match(html, /<span class="catalog-icon-name">close<\/span>/)
    })

    it("não mostra a seção quando não há ícones", () => {
        assert.doesNotMatch(buildCatalogHtml(createTokens()), /id="icones"/)
        assert.doesNotMatch(buildCatalogHtml(createTokens(), []), /id="icones"/)
    })

    it("escapa o nome do ícone", () => {
        const html = buildCatalogHtml(createTokens(), [{ name: "<img src=x onerror=alert(1)>", markup: "<svg></svg>" }])

        assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/)
        assert.doesNotMatch(html, /<img src=x/)
    })

    it("não altera as outras seções", () => {
        const withIcons = buildCatalogHtml(createTokens(), samples)
        const without = buildCatalogHtml(createTokens())

        assert.equal(withIcons.replace(/<section id="icones">.*?<\/section>/s, ""), without)
    })

    it("tem estilo de grade que quebra em linhas e nome dos ícones", () => {
        const css = readFileSync(new URL("../catalog.css", import.meta.url), "utf8")

        assert.match(css, /\.catalog-icon-grid\s*\{[^}]*repeat\(auto-fill/)
        assert.match(css, /\.catalog-icon-name\s*\{/)
    })
})

describe("acessibilidade da página do catálogo", () => {
    it("não tem violações detectadas pelo axe", async () => {
        const html = buildCatalogHtml(designSystemTokens)
        const { window } = new JSDOM(html, { url: "http://localhost/" })
        const previous = { window: Reflect.get(globalThis, "window"), document: Reflect.get(globalThis, "document") }
        Reflect.set(globalThis, "window", window)
        Reflect.set(globalThis, "document", window.document)

        try {
            const results = await axe.run(window.document.documentElement)
            assert.deepEqual(
                results.violations.map((violation) => `${violation.id}: ${violation.help}`),
                []
            )
        } finally {
            for (const [name, value] of Object.entries(previous)) {
                if (value === undefined) {
                    Reflect.deleteProperty(globalThis, name)
                } else {
                    Reflect.set(globalThis, name, value)
                }
            }
        }
    })
})

describe("acessibilidade da página do catálogo com a seção de ícones", () => {
    const iconSamples = [
        { name: "search", markup: '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="8"></circle></svg>' }
    ]

    it("não tem violações detectadas pelo axe", async () => {
        const html = buildCatalogHtml(designSystemTokens, iconSamples)
        const { window } = new JSDOM(html, { url: "http://localhost/" })
        const previous = { window: Reflect.get(globalThis, "window"), document: Reflect.get(globalThis, "document") }
        Reflect.set(globalThis, "window", window)
        Reflect.set(globalThis, "document", window.document)

        try {
            const results = await axe.run(window.document.documentElement)
            assert.deepEqual(
                results.violations.map((violation) => `${violation.id}: ${violation.help}`),
                []
            )
        } finally {
            for (const [name, value] of Object.entries(previous)) {
                if (value === undefined) {
                    Reflect.deleteProperty(globalThis, name)
                } else {
                    Reflect.set(globalThis, name, value)
                }
            }
        }
    })

    it("mostra a seção de componentes com as amostras recebidas", () => {
        const html = buildCatalogHtml(createTokens(), [], [
            { name: "alfa", title: "Alfa", legend: "Primeira amostra", markup: "<button>Alfa</button>" },
            { name: "beta", title: "Beta", legend: "Segunda amostra", markup: "<a href=\"#\">Beta</a>" }
        ])

        assert.match(html, /<section id="componentes"><h2 class="catalog-section-title">Componentes<\/h2>/)
        assert.match(html, /Primeira amostra/)
        assert.match(html, /<div class="catalog-component-sample" data-component-sample="alfa"><button>Alfa<\/button><\/div>/)
        assert.match(html, /<div class="catalog-component-sample" data-component-sample="beta"><a href="#">Beta<\/a><\/div>/)
    })

    it("não mostra a seção de componentes sem amostras", () => {
        assert.doesNotMatch(buildCatalogHtml(createTokens()), /id="componentes"/)
        assert.doesNotMatch(buildCatalogHtml(createTokens(), [], []), /id="componentes"/)
    })

    it("escapa o título, a legenda e o nome da amostra", () => {
        const html = buildCatalogHtml(createTokens(), [], [
            { name: "a\"b", title: "<b>t</b>", legend: "<i>l</i>", markup: "<span></span>" }
        ])

        assert.doesNotMatch(html, /<b>t<\/b>|<i>l<\/i>/)
        assert.match(html, /data-component-sample="a&quot;b"/)
    })

    it("liga o estilo e o script dos componentes", () => {
        const html = buildCatalogHtml(createTokens())

        assert.match(html, /<link rel="stylesheet" href="components\.css">/)
        assert.match(html, /<script src="components\.js"><\/script>/)
        assert.doesNotMatch(html, /type="module"/)
    })
})

describe("buildCatalogHtml, seção Escala de texto", () => {
    const looseTokens = (): DesignTokens => ({
        fontWeight: { tokens: [{ name: "font-weight-semibold", value: "600", usage: "Peso de botões" }] },
        letterSpacing: { tokens: [{ name: "letter-spacing-wide", value: "0.1em", usage: "Rótulos largos" }] },
        lineHeight: { tokens: [{ name: "line-height-tight", value: "1.5", usage: "Textos compactos" }] }
    })

    const sectionOf = (tokens: DesignTokens): Element | null =>
        new JSDOM(buildCatalogHtml(createTokens(tokens))).window.document.querySelector("#escala-de-texto")

    it("mostra os tokens soltos de peso, espaçamento e altura de linha com nome, valor e uso", () => {
        const text = sectionOf(looseTokens())?.textContent ?? ""

        assert.match(text, /Escala de texto/)
        assert.match(text, /--font-weight-semibold · 600/)
        assert.match(text, /Peso de botões/)
        assert.match(text, /--letter-spacing-wide · 0\.1em/)
        assert.match(text, /Rótulos largos/)
        assert.match(text, /--line-height-tight · 1\.5/)
        assert.match(text, /Textos compactos/)
    })

    it("aplica cada token ao exemplo por var()", () => {
        const html = buildCatalogHtml(createTokens(looseTokens()))

        assert.match(html, /font-weight: var\(--font-weight-semibold\)/)
        assert.match(html, /letter-spacing: var\(--letter-spacing-wide\)/)
        assert.match(html, /line-height: var\(--line-height-tight\)/)
    })

    it("põe a seção depois da tipografia", () => {
        const html = buildCatalogHtml(createTokens(looseTokens()))

        assert.ok(html.indexOf('id="tipografia"') < html.indexOf('id="escala-de-texto"'))
        assert.ok(html.indexOf('id="escala-de-texto"') < html.indexOf('id="espaco"'))
    })

    it("não mostra a seção quando os três grupos estão vazios ou faltam", () => {
        assert.equal(sectionOf({}), null)
        assert.equal(sectionOf({ fontWeight: { tokens: [] }, letterSpacing: { tokens: [] }, lineHeight: { tokens: [] } }), null)
    })

    it("mostra só os grupos que têm tokens", () => {
        const text = sectionOf({ fontWeight: looseTokens().fontWeight })?.textContent ?? ""

        assert.match(text, /--font-weight-semibold/)
        assert.doesNotMatch(text, /letter-spacing-wide|line-height-tight/)
    })

    it("escapa o nome, o valor e o uso dos tokens soltos", () => {
        const injected = { tokens: [{ name: INJECTED_MARKUP, value: INJECTED_MARKUP, usage: INJECTED_MARKUP }] }

        assertNothingInjected(buildCatalogHtml(createTokens({ fontWeight: injected })))
        assertNothingInjected(buildCatalogHtml(createTokens({ letterSpacing: injected })))
        assertNothingInjected(buildCatalogHtml(createTokens({ lineHeight: injected })))
    })

    it("mostra no catálogo real os seis tokens soltos", () => {
        const text = new JSDOM(buildCatalogHtml(designSystemTokens)).window.document.querySelector("#escala-de-texto")?.textContent ?? ""

        for (const name of ["font-weight-regular", "font-weight-medium", "font-weight-semibold", "font-weight-bold", "letter-spacing-wide", "line-height-tight"]) {
            assert.ok(text.includes(`--${name}`), name)
        }
    })
})
