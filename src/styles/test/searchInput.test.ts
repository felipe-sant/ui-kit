import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const baseCss = removeMediaBlocks(css)
const forcedColorsCss = extractMediaBlocks(css, "(forced-colors: active)")

const root = ".uk-search-input"
const control = ".uk-search-input__control"
const icon = ".uk-search-input__icon"
const clear = ".uk-search-input__clear"

const declarationsIn = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("estilo do SearchInput", () => {
    it("o campo ocupa a largura disponível e serve de referência para a lupa e o botão", () => {
        const declarations = declarationsIn(baseCss, root)

        assert.match(declarations, /position:\s*relative/)
        assert.match(declarations, /width:\s*100%/)
    })

    it("o controle tem o fundo, a borda e a altura mínima do campo de texto do kit", () => {
        const declarations = declarationsIn(baseCss, control)

        assert.match(declarations, /width:\s*100%/)
        assert.match(declarations, /min-height:\s*var\(--hit-min\)/)
        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--border-control\)/)
        assert.match(declarations, /border-radius:\s*var\(--radius\)/)
        assert.match(declarations, /background-color:\s*var\(--bg-page\)/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
        assert.match(declarations, /font-family:\s*var\(--font-body\)/)
        assert.match(declarations, /font-size:\s*var\(--font-size-body\)/)
    })

    it("o campo reserva o espaço do botão de limpar e da lupa nos dois lados, sempre do mesmo tamanho", () => {
        const declarations = declarationsIn(baseCss, control)

        assert.match(declarations, /padding:\s*var\(--space-3\) var\(--hit-min\)/)
    })

    it("o texto de exemplo usa a cor fraca do texto e o campo com foco mostra o contorno do kit", () => {
        assert.match(declarationsIn(baseCss, `${control}::placeholder`), /color:\s*var\(--text-weak\)/)
        const focus = declarationsIn(baseCss, `${control}:focus-visible`)

        assert.match(focus, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(focus, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("o botão nativo de limpar do navegador fica escondido", () => {
        assert.match(declarationsIn(baseCss, `${control}::-webkit-search-cancel-button`), /appearance:\s*none/)
    })

    it("a lupa fica absoluta à esquerda, na cor fraca do texto, sem pegar o ponteiro", () => {
        const declarations = declarationsIn(baseCss, icon)

        assert.match(declarations, /position:\s*absolute/)
        assert.match(declarations, /inset-block:\s*0/)
        assert.match(declarations, /left:\s*var\(--space-4\)/)
        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /align-items:\s*center/)
        assert.match(declarations, /color:\s*var\(--text-weak\)/)
        assert.match(declarations, /pointer-events:\s*none/)
    })

    it("o botão de limpar fica absoluto à direita, centralizado, com a altura mínima de toque", () => {
        const declarations = declarationsIn(baseCss, clear)

        assert.match(declarations, /position:\s*absolute/)
        assert.match(declarations, /right:\s*0/)
        assert.match(declarations, /inset-block:\s*0/)
        assert.match(declarations, /margin-block:\s*auto/)
        assert.match(declarations, /width:\s*var\(--hit-min\)/)
        assert.match(declarations, /height:\s*var\(--hit-min\)/)
    })

    it("nas cores forçadas a lupa usa a cor do texto do sistema", () => {
        assert.match(declarationsIn(forcedColorsCss, icon), /color:\s*CanvasText/)
    })

    it("não usa valor fixo de cor ou medida no bloco", () => {
        const block = [root, control, icon, clear].map((selector) => declarationsIn(baseCss, selector)).join("\n")

        assert.doesNotMatch(block, /#[0-9a-f]{3,8}\b|\b\d+(\.\d+)?(px|rem|em)\b/i)
    })
})
