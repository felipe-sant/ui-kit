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
    const rule = rules.find((candidate) => candidate.selectors.includes(selector))
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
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

    it("a tabela rola de lado dentro dela mesma e não passa da largura do documento", () => {
        const declarations = declarationsOf(".uk-markdown table")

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

    it("no alto contraste as bordas da tabela e do bloco de código usam a cor do sistema", () => {
        const rule = findRules(forcedColorsCss).find((candidate) => candidate.selectors.includes(".uk-markdown pre"))

        assert.ok(rule, "regra do bloco de código não encontrada")
        assert.deepEqual(
            [".uk-markdown pre", ".uk-markdown th", ".uk-markdown td"].filter((selector) => !rule.selectors.includes(selector)),
            []
        )
        assert.match(rule.declarations, /border-color:\s*CanvasText/)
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
})
