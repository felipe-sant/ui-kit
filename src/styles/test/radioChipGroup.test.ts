import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const baseCss = removeMediaBlocks(css)
const hoverCss = extractMediaBlocks(css, "(hover: hover)")
const forcedColorsCss = extractMediaBlocks(css, "(forced-colors: active)")
const reducedMotionCss = extractMediaBlocks(css, "(prefers-reduced-motion: reduce)")

const group = ".uk-radio-chip-group"
const chip = ".uk-radio-chip-group__chip"
const input = ".uk-radio-chip-group__input"
const checked = `${chip}:has(${input}:checked)`
const focused = `${chip}:has(${input}:focus-visible)`
const disabled = `${chip}:has(${input}:disabled)`

const declarationsIn = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("estilo do RadioChipGroup", () => {
    it("o conjunto de campos não tem borda, margem, espaço interno nem largura mínima", () => {
        const declarations = declarationsIn(baseCss, group)

        assert.match(declarations, /margin:\s*0/)
        assert.match(declarations, /padding:\s*0/)
        assert.match(declarations, /border:\s*0/)
        assert.match(declarations, /min-width:\s*0/)
    })

    it("a legenda usa a fonte, o tamanho, a cor, as maiúsculas e o espaçamento do rótulo do kit, com margem embaixo", () => {
        const declarations = declarationsIn(baseCss, `${group}__legend`)

        assert.match(declarations, /font-family:\s*var\(--font-mono\)/)
        assert.match(declarations, /font-size:\s*var\(--font-size-label\)/)
        assert.match(declarations, /color:\s*var\(--text-label\)/)
        assert.match(declarations, /text-transform:\s*uppercase/)
        assert.match(declarations, /letter-spacing:\s*var\(--letter-spacing-label\)/)
        assert.match(declarations, /margin-bottom:\s*var\(--space-2\)/)
    })

    it("as opções ficam em linha, quebram a linha e usam o espaço do kit", () => {
        const declarations = declarationsIn(baseCss, `${group}__options`)

        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /flex-wrap:\s*wrap/)
        assert.match(declarations, /gap:\s*var\(--space-2\)/)
    })

    it("o chip tem a altura mínima de toque, os cantos, a fonte, o peso e o repouso do botão de filtro", () => {
        const declarations = declarationsIn(baseCss, chip)

        assert.match(declarations, /position:\s*relative/)
        assert.match(declarations, /min-height:\s*var\(--hit-min\)/)
        assert.match(declarations, /padding:\s*var\(--space-2\) var\(--space-4\)/)
        assert.match(declarations, /gap:\s*var\(--space-1\)/)
        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--border-control\)/)
        assert.match(declarations, /border-radius:\s*var\(--radius\)/)
        assert.match(declarations, /background-color:\s*transparent/)
        assert.match(declarations, /color:\s*var\(--text-body\)/)
        assert.match(declarations, /font-family:\s*var\(--font-body\)/)
        assert.match(declarations, /font-size:\s*var\(--font-size-body-sm\)/)
        assert.match(declarations, /font-weight:\s*500/)
    })

    it("a opção nativa fica invisível, mas focável, cobrindo o chip", () => {
        const declarations = declarationsIn(baseCss, input)

        assert.match(declarations, /position:\s*absolute/)
        assert.match(declarations, /inset:\s*0/)
        assert.match(declarations, /opacity:\s*0/)
        assert.match(declarations, /margin:\s*0/)
        assert.doesNotMatch(declarations, /display:\s*none|visibility:\s*hidden/)
    })

    it("a passagem do ponteiro só vale onde há ponteiro e nunca no desligado", () => {
        const declarations = declarationsIn(hoverCss, `${chip}:hover:where(:not(:has(${input}:disabled)))`)

        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
        assert.doesNotMatch(baseCss, /\.uk-radio-chip-group__chip:hover/)
    })

    it("o chip da opção marcada tem a borda mais grossa na cor da marca, o fundo de destaque e o texto forte", () => {
        const declarations = declarationsIn(baseCss, checked)

        assert.match(declarations, /border-width:\s*var\(--border-width-active\)/)
        assert.match(declarations, /border-color:\s*var\(--brand-variant\)/)
        assert.match(declarations, /background-color:\s*var\(--bg-highlight\)/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
    })

    it("o chip marcado compensa o espaço interno pela borda mais grossa, para o tamanho não mudar", () => {
        const declarations = declarationsIn(baseCss, checked)
        const thickness = "\\(var\\(--border-width-active\\) - var\\(--border-width\\)\\)"

        assert.match(declarations, new RegExp(`padding:\\s*calc\\(var\\(--space-2\\) - ${thickness}\\)\\s+calc\\(var\\(--space-4\\) - ${thickness}\\)`))
    })

    it("o chip mostra o contorno de foco quando a opção recebe foco", () => {
        const declarations = declarationsIn(baseCss, focused)

        assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("a transição das três cores usa a duração rápida do kit e some com o movimento reduzido do sistema e da página", () => {
        const declarations = declarationsIn(baseCss, chip)

        assert.match(declarations, /color var\(--dur-fast\) ease/)
        assert.match(declarations, /background-color var\(--dur-fast\) ease/)
        assert.match(declarations, /border-color var\(--dur-fast\) ease/)
        assert.match(declarationsIn(reducedMotionCss, `:root:not([data-motion]) ${chip}`), /transition:\s*none/)
        assert.match(declarationsIn(baseCss, `:root[data-motion="reduced"] ${chip}`), /transition:\s*none/)
    })

    it("desligado fica com metade da opacidade, cursor de proibido e borda tracejada", () => {
        const declarations = declarationsIn(baseCss, disabled)

        assert.match(declarations, /opacity:\s*0\.5/)
        assert.match(declarations, /cursor:\s*not-allowed/)
        assert.match(declarations, /border-style:\s*dashed/)
        assert.match(declarationsIn(baseCss, `${input}:disabled`), /cursor:\s*not-allowed/)
    })

    it("nas cores forçadas, o repouso usa ButtonText, o marcado usa Highlight e ButtonText, e o desligado usa GrayText tracejado", () => {
        assert.match(declarationsIn(forcedColorsCss, chip), /border-color:\s*ButtonText/)
        const checkedDeclarations = declarationsIn(forcedColorsCss, checked)
        assert.match(checkedDeclarations, /border-color:\s*Highlight/)
        assert.match(checkedDeclarations, /color:\s*ButtonText/)
        const disabledDeclarations = declarationsIn(forcedColorsCss, disabled)
        assert.match(disabledDeclarations, /border-color:\s*GrayText/)
        assert.match(disabledDeclarations, /color:\s*GrayText/)
        assert.match(disabledDeclarations, /border-style:\s*dashed/)
    })

    it("não usa valor fixo de cor ou medida no bloco, além do peso da fonte e da opacidade", () => {
        const block = [group, `${group}__legend`, `${group}__options`, chip, input, checked, focused, disabled]
            .map((selector) => declarationsIn(baseCss, selector))
            .join("\n")

        assert.doesNotMatch(block, /#[0-9a-f]{3,8}\b|\b\d+(\.\d+)?(px|rem|em)\b/i)
    })
})
