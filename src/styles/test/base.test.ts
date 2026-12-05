import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import designSystemTokens from "#tokens/tokens.json" with { type: "json" }
import buildTokensCss from "#src/tokens/buildTokensCss.ts"
import findUnprefixedClasses from "../findUnprefixedClasses.ts"
import { findRules } from "./findRules.ts"

const baseCss = readFileSync(join(import.meta.dirname, "..", "base.css"), "utf8")
const componentsCss = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const tokensCss = buildTokensCss(designSystemTokens)

const bodyOf = (...selectors: string[]): string => {
    const rule = findRules(baseCss).find((candidate) => candidate.selectors.join() === selectors.join())
    assert.ok(rule, `regra ${selectors.join(", ")} não encontrada`)
    return rule.declarations
}

describe("arquivo de base", () => {
    it("toda variável usada no arquivo de base existe no arquivo de tokens", () => {
        const used = [...baseCss.matchAll(/var\(--([a-z0-9-]+)/g)].map(([, name]) => {
            assert.ok(name, "a variável usada não tem nome")
            return name
        })
        const missing = [...new Set(used)].filter((name) => !tokensCss.includes(`--${name}:`))

        assert.ok(used.length > 0)
        assert.deepEqual(missing, [])
    })

    it("não tem classe sem o prefixo do kit", () => {
        assert.deepEqual(findUnprefixedClasses(baseCss), [])
    })

    it("zera margens e espaços internos e usa a caixa com borda", () => {
        const reset = bodyOf("*", "*::before", "*::after")

        assert.match(reset, /box-sizing:\s*border-box/)
        assert.match(reset, /margin:\s*0/)
        assert.match(reset, /padding:\s*0/)
    })

    it("faz campos e botões herdarem a fonte", () => {
        assert.match(bodyOf("button", "input", "select", "textarea"), /font:\s*inherit/)
    })

    it("dá ao corpo o fundo da página, o texto corrido, a família, o tamanho e a altura de linha do corpo", () => {
        const body = bodyOf("body")

        assert.match(body, /background-color:\s*var\(--bg-page\)/)
        assert.match(body, /color:\s*var\(--text-body\)/)
        assert.match(body, /font-family:\s*var\(--font-body\)/)
        assert.match(body, /font-size:\s*var\(--font-size-body\)/)
        assert.match(body, /line-height:\s*var\(--line-height-body\)/)
    })

    it("dá aos títulos de 1 a 4 a família dos títulos", () => {
        assert.match(bodyOf("h1", "h2", "h3", "h4"), /font-family:\s*var\(--font-heading\)/)
    })

    for (const level of ["h1", "h2", "h3", "h4"]) {
        it(`dá ao ${level} o tamanho, o peso e a altura de linha do nível`, () => {
            const rule = bodyOf(level)

            assert.match(rule, new RegExp(`font-size:\\s*var\\(--font-size-${level}\\)`))
            assert.match(rule, new RegExp(`font-weight:\\s*var\\(--font-weight-${level}\\)`))
            assert.match(rule, new RegExp(`line-height:\\s*var\\(--line-height-${level}\\)`))
        })
    }

    for (const level of ["h1", "h2", "h3"]) {
        it(`dá ao ${level} o espaçamento de letras do nível`, () => {
            assert.match(bodyOf(level), new RegExp(`letter-spacing:\\s*var\\(--letter-spacing-${level}\\)`))
        })
    }

    it("o h4 não usa espaçamento de letras, porque o nível não define", () => {
        assert.doesNotMatch(bodyOf("h4"), /letter-spacing/)
    })

    it("mostra o anel de foco na cor do tema, com a espessura da borda ativa e o afastamento do foco", () => {
        const focus = bodyOf(":focus-visible")

        assert.match(focus, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(focus, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("não usa valor fixo que já existe como token", () => {
        assert.doesNotMatch(baseCss, /\b2px\b|\b1px\b|\b1rem\b|\b1\.65\b/)
    })

    it("não depende do arquivo de base nos componentes nem nos tokens", () => {
        assert.doesNotMatch(componentsCss, /base\.css/)
        assert.doesNotMatch(tokensCss, /base\.css/)
    })
})
