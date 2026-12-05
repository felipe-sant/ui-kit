import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }
import buildTokensCss from "#src/tokens/buildTokensCss.ts"
import findUnprefixedClasses from "../findUnprefixedClasses.ts"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const markdownCss = readFileSync(join(import.meta.dirname, "..", "markdown.css"), "utf8")
const tokensCss = buildTokensCss(designSystemTokens)
const cssOutsideMedia = removeMediaBlocks(markdownCss)
const forcedColorsCss = extractMediaBlocks(markdownCss, "(forced-colors: active)")
const rules = findRules(cssOutsideMedia)

const declarationsOf = (selector: string): string => {
    const matching = rules.filter((candidate) => candidate.selectors.includes(selector))
    assert.ok(matching.length > 0, `regra ${selector} não encontrada`)
    return matching.map((rule) => rule.declarations).join("\n")
}

const NAMED_COLORS = /(?<![\w-])(red|green|blue|black|white|gray|grey|orange|yellow|purple|pink|brown|silver|gold|navy|teal|maroon|olive|lime|aqua|fuchsia|cyan|magenta|transparent)(?![\w-])/i

describe("estilo do módulo de Markdown", () => {
    it("só usa classes com o prefixo uk-", () => {
        assert.deepEqual(findUnprefixedClasses(markdownCss), [])
    })

    it("todo seletor parte do documento do Markdown", () => {
        const selectors = [...rules, ...findRules(forcedColorsCss)].flatMap((rule) => rule.selectors)

        assert.ok(selectors.length > 0)
        assert.deepEqual(selectors.filter((selector) => !selector.startsWith(".uk-markdown")), [])
    })

    it("não escreve cor à mão fora das variáveis dos tokens", () => {
        const withoutVariables = markdownCss.replace(/var\([^)]*\)/g, "")

        assert.doesNotMatch(withoutVariables, /#[0-9a-f]{3,8}\b/i)
        assert.doesNotMatch(withoutVariables, /\b(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color)\(/i)
        assert.doesNotMatch(cssOutsideMedia.replace(/var\([^)]*\)/g, ""), NAMED_COLORS)
    })

    it("toda variável usada existe nos tokens", () => {
        const used = [...markdownCss.matchAll(/var\(--([a-z0-9-]+)/g)].map(([, name]) => name ?? "")
        const missing = [...new Set(used)].filter((name) => !tokensCss.includes(`--${name}:`))

        assert.ok(used.length > 0)
        assert.deepEqual(missing, [])
    })

    it("o tema escuro vem dos tokens, sem regra própria do módulo", () => {
        assert.doesNotMatch(markdownCss, /prefers-color-scheme|data-theme|color-scheme/)
    })

    it("o documento usa a fonte, a cor e o tamanho de texto dos tokens", () => {
        const declarations = declarationsOf(".uk-markdown")

        assert.match(declarations, /font-family:\s*var\(--font-body\)/)
        assert.match(declarations, /color:\s*var\(--text-body\)/)
        assert.match(declarations, /font-size:\s*var\(--font-size-body\)/)
    })

    it("o contêiner da tabela rola de lado dentro dele mesmo e não passa da largura do documento", () => {
        const declarations = declarationsOf(".uk-markdown__table")

        assert.match(declarations, /overflow-x:\s*auto/)
        assert.match(declarations, /max-width:\s*100%/)
    })

    it("o bloco de código rola de lado dentro dele mesmo e não passa da largura do documento", () => {
        const declarations = declarationsOf(".uk-markdown pre")

        assert.match(declarations, /overflow-x:\s*auto/)
        assert.match(declarations, /max-width:\s*100%/)
    })

    it("o bloco de código usa fundo, texto, borda e fonte dos tokens", () => {
        const declarations = declarationsOf(".uk-markdown pre")

        assert.match(declarations, /background-color:\s*var\(--code-bg\)/)
        assert.match(declarations, /color:\s*var\(--code-text\)/)
        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--border-subtle\)/)
        assert.match(declarations, /font-family:\s*var\(--font-mono\)/)
    })

    it("as células da tabela têm borda dos tokens", () => {
        assert.match(declarationsOf(".uk-markdown th"), /border:\s*var\(--border-width\) solid var\(--border-subtle\)/)
        assert.match(declarationsOf(".uk-markdown td"), /border:\s*var\(--border-width\) solid var\(--border-subtle\)/)
    })

    it("no alto contraste as células e o bloco de código têm borda na cor do sistema, sem borda dupla no contêiner da tabela", () => {
        const rule = findRules(forcedColorsCss).find((candidate) => candidate.selectors.includes(".uk-markdown pre"))

        assert.ok(rule, "regra do bloco de código não encontrada")
        assert.deepEqual(rule.selectors, [".uk-markdown pre", ".uk-markdown th", ".uk-markdown td"])
        assert.match(rule.declarations, /border:\s*var\(--border-width\) solid CanvasText/)
        assert.doesNotMatch(forcedColorsCss, /uk-markdown__table/)
        assert.doesNotMatch(forcedColorsCss, /\b1px\b/)
    })

    it("o link usa a cor de link e o foco usa o anel de foco do kit", () => {
        assert.match(declarationsOf(".uk-markdown a"), /color:\s*var\(--text-link\)/)

        const focus = declarationsOf(".uk-markdown a:focus-visible")

        assert.match(focus, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(focus, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("a imagem não passa da largura do documento", () => {
        assert.match(declarationsOf(".uk-markdown img"), /max-width:\s*100%/)
    })

    it("o documento quebra palavra longa sem criar rolagem na página", () => {
        assert.match(declarationsOf(".uk-markdown"), /overflow-wrap:\s*anywhere/)
    })

    it("a tabela não vira bloco, para manter a semântica de tabela", () => {
        assert.doesNotMatch(declarationsOf(".uk-markdown table"), /display:\s*block|overflow-x|overflow:/)
    })

    it("o cabeçalho da tabela usa o fundo elevado e peso 600, e as células usam o texto pequeno e o espaço da designer", () => {
        const header = declarationsOf(".uk-markdown th")

        assert.match(header, /background-color:\s*var\(--bg-raised\)/)
        assert.match(header, /font-weight:\s*600/)
        for (const selector of [".uk-markdown th", ".uk-markdown td"]) {
            const declarations = declarationsOf(selector)

            assert.match(declarations, /padding:\s*var\(--space-2\) var\(--space-3\)/, selector)
            assert.match(declarations, /font-size:\s*var\(--font-size-body-sm\)/, selector)
            assert.match(declarations, /min-width:/, selector)
        }
    })

    it("o bloco de código não quebra linha e usa o texto pequeno no celular", () => {
        assert.match(declarationsOf(".uk-markdown pre"), /white-space:\s*pre(;|\s*$)/)

        const mobile = findRules(extractMediaBlocks(markdownCss, "(max-width: 40rem)")).find((rule) => rule.selectors.includes(".uk-markdown pre"))

        assert.ok(mobile, "regra do celular não encontrada")
        assert.match(mobile.declarations, /font-size:\s*var\(--font-size-caption\)/)
    })

    it("o título-link usa a cor forte do texto, sem sublinhado, e sublinha no foco e no hover", () => {
        assert.match(declarationsOf(".uk-markdown h2 a"), /color:\s*var\(--text-strong\)/)
        assert.match(declarationsOf(".uk-markdown h2 a"), /text-decoration:\s*none/)
        assert.match(declarationsOf(".uk-markdown h2 a:focus-visible"), /text-decoration:\s*underline/)

        const hover = findRules(extractMediaBlocks(markdownCss, "(hover: hover)")).find((rule) => rule.selectors.includes(".uk-markdown h2 a:hover"))

        assert.ok(hover, "regra de hover não encontrada")
        assert.match(hover.declarations, /text-decoration:\s*underline/)
    })

    it("o título-link não remove o anel de foco do kit que o link já tem", () => {
        assert.doesNotMatch(declarationsOf(".uk-markdown h2 a:focus-visible"), /outline/)
        assert.doesNotMatch(declarationsOf(".uk-markdown h2 a"), /outline/)
    })

    it("o contêiner da tabela e o bloco de código mostram o anel de foco do kit quando o teclado chega neles", () => {
        for (const selector of [".uk-markdown__table:focus-visible", ".uk-markdown pre:focus-visible"]) {
            const declarations = declarationsOf(selector)

            assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/, selector)
            assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/, selector)
        }
    })
})

const highlightColors: [string, string[], string][] = [
    ["comentário e meta", ["comment", "quote", "meta"], "code-comment"],
    ["palavra-chave, literal e tipo embutido", ["keyword", "literal", "built_in"], "code-keyword"],
    ["texto entre aspas e expressão regular", ["string", "regexp", "meta-string"], "code-string"],
    ["número, símbolo e marcador de lista", ["number", "symbol", "bullet"], "code-number"],
    ["função, título e seção", ["title", "function_", "section"], "code-function"],
    ["parâmetros de função", ["params"], "code-text"],
    ["tipo, classe e atributo", ["type", "class_", "attr", "attribute"], "code-type"],
    ["operador e variável", ["operator", "variable"], "code-text"]
]

describe("realce do código usa os tokens definidos pela designer", () => {
    for (const [label, classNames, token] of highlightColors) {
        for (const className of classNames) {
            it(`${label}: .uk-code-${className} usa ${token}`, () => {
                assert.match(declarationsOf(`.uk-markdown .uk-code-${className}`), new RegExp(`color:\\s*var\\(--${token}\\)`))
            })
        }
    }

    it("o comentário fica em itálico", () => {
        for (const className of ["comment", "quote"]) {
            assert.match(declarationsOf(`.uk-markdown .uk-code-${className}`), /font-style:\s*italic/)
        }
    })

    it("a palavra-chave e o literal ficam em negrito", () => {
        for (const className of ["keyword", "literal"]) {
            assert.match(declarationsOf(`.uk-markdown .uk-code-${className}`), /font-weight:\s*(700|bold)/)
        }
    })

    it("a classe tem a cor de tipo mesmo quando o título de função vem junto", () => {
        const positionOf = (selector: string): number => rules.findIndex((rule) => rule.selectors.includes(selector))

        assert.ok(positionOf(".uk-markdown .uk-code-title") >= 0)
        assert.ok(positionOf(".uk-markdown .uk-code-class_") > positionOf(".uk-markdown .uk-code-title"))
    })

    it("o atributo dentro dos parâmetros de função usa a cor do texto, não a de tipo", () => {
        const declarations = declarationsOf(".uk-markdown .uk-code-params .uk-code-attr")

        assert.match(declarations, /color:\s*var\(--code-text\)/)
    })
})
