import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

const escapeForPattern = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const findRule = (source: string, selector: string): string | undefined =>
    source.match(new RegExp(`(?:^|\\})\\s*${escapeForPattern(selector)}\\s*\\{([^}]*)\\}`))?.[1]

const visibleSelector = ".uk-reveal:not(.uk-reveal--hidden)"

describe("visual da Reveal", () => {
    it("escondida, fica transparente e deslocada para baixo pelo token space-6, só na vertical", () => {
        const rule = findRule(cssOutsideMedia, ".uk-reveal--hidden")

        assert.match(rule ?? "", /opacity:\s*0/)
        assert.match(rule ?? "", /transform:\s*translateY\(var\(--space-6\)\)/)
    })

    it("a entrada dura o token dur-base com a curva padrão e anima só opacidade e deslocamento", () => {
        const rule = findRule(cssOutsideMedia, visibleSelector)

        assert.match(rule ?? "", /transition:\s*opacity\s+var\(--dur-base\)\s+var\(--ease\),\s*transform\s+var\(--dur-base\)\s+var\(--ease\)/)
        assert.doesNotMatch(rule ?? "", /transition:\s*all/)
    })

    it("o esconder não anima: a transição só existe no estado visível", () => {
        assert.doesNotMatch(findRule(cssOutsideMedia, ".uk-reveal--hidden") ?? "", /transition/)
        assert.doesNotMatch(findRule(cssOutsideMedia, ".uk-reveal") ?? "", /transition/)
    })

    for (const step of [0, 1, 2, 3, 4, 5]) {
        it(`o passo ${step} atrasa a entrada em passo vezes o token stagger`, () => {
            const rule = findRule(cssOutsideMedia, `.uk-reveal--step-${step}`)

            assert.match(rule ?? "", new RegExp(`transition-delay:\\s*calc\\(var\\(--stagger\\)\\s*\\*\\s*${step}\\)`))
        })
    }

    it("não há passo além de 5", () => {
        assert.doesNotMatch(css, /\.uk-reveal--step-6/)
    })

    it("com movimento reduzido do sistema, sem atributo na página, nunca fica escondida nem anima nem atrasa", () => {
        const block = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{(?:[^@]*?):root:not\(\[data-motion\]\) \.uk-reveal--hidden[^@]*?\n\}/)?.[0] ?? ""

        assert.match(block, /:root:not\(\[data-motion\]\) \.uk-reveal--hidden\s*\{[^}]*opacity:\s*1[^}]*transform:\s*none/)
        assert.match(block, /:root:not\(\[data-motion\]\) \.uk-reveal\s*\{[^}]*transition:\s*none/)
        assert.match(block, /:root:not\(\[data-motion\]\) \.uk-reveal\s*\{[^}]*transition-delay:\s*0s/)
    })

    it("com movimento reduzido da página, nunca fica escondida nem anima nem atrasa", () => {
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-reveal--hidden\s*\{[^}]*opacity:\s*1[^}]*transform:\s*none/)
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-reveal\s*\{[^}]*transition:\s*none/)
        assert.match(cssOutsideMedia, /:root\[data-motion="reduced"\] \.uk-reveal\s*\{[^}]*transition-delay:\s*0s/)
    })

    it("a regra do sistema fica só dentro do @media de movimento reduzido", () => {
        assert.doesNotMatch(cssOutsideMedia, /:root:not\(\[data-motion\]\) \.uk-reveal/)
    })

    it("não usa cor", () => {
        const reveal = [...css.matchAll(/[^{}]*\.uk-reveal[^{}]*\{[^}]*\}/g)].map((match) => match[0]).join("\n")

        assert.doesNotMatch(reveal, /#[0-9a-f]{3,8}\b|rgb|hsl|color/i)
    })
})
