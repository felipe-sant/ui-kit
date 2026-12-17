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

const button = ".uk-filter-group__button"
const active = `${button}[aria-pressed="true"]`

const declarationsIn = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("estilo do FilterGroup", () => {
    it("o grupo quebra a linha com o espaço entre botões do kit, sem rolagem lateral", () => {
        const declarations = declarationsIn(baseCss, ".uk-filter-group")

        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /flex-wrap:\s*wrap/)
        assert.match(declarations, /gap:\s*var\(--space-2\)/)
        assert.doesNotMatch(declarations, /overflow/)
    })

    it("o botão de filtro tem a altura mínima de toque, os cantos, a fonte, o tamanho e o peso do kit", () => {
        const declarations = declarationsIn(baseCss, button)

        assert.match(declarations, /min-height:\s*var\(--hit-min\)/)
        assert.match(declarations, /border-radius:\s*var\(--radius\)/)
        assert.match(declarations, /font-family:\s*var\(--font-body\)/)
        assert.match(declarations, /font-size:\s*var\(--font-size-body-sm\)/)
        assert.match(declarations, /font-weight:\s*500/)
    })

    it("o botão tem o espaço interno e o espaço de 4px entre o ícone e o rótulo", () => {
        const declarations = declarationsIn(baseCss, button)

        assert.match(declarations, /padding:\s*var\(--space-2\) var\(--space-4\)/)
        assert.match(declarations, /gap:\s*var\(--space-1\)/)
    })

    it("em repouso tem borda de controle, fundo transparente e texto do corpo", () => {
        const declarations = declarationsIn(baseCss, button)

        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--border-control\)/)
        assert.match(declarations, /background-color:\s*transparent/)
        assert.match(declarations, /color:\s*var\(--text-body\)/)
    })

    it("a passagem do ponteiro só vale onde há ponteiro, com o fundo elevado e o texto forte", () => {
        const declarations = declarationsIn(hoverCss, `${button}:hover`)

        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
        assert.doesNotMatch(baseCss, /\.uk-filter-group__button:hover/)
    })

    it("ativo tem a borda mais grossa na cor da marca, o fundo de destaque e o texto forte", () => {
        const declarations = declarationsIn(baseCss, active)

        assert.match(declarations, /border-width:\s*var\(--border-width-active\)/)
        assert.match(declarations, /border-color:\s*var\(--brand-variant\)/)
        assert.match(declarations, /background-color:\s*var\(--bg-highlight\)/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
    })

    it("ativo compensa o espaço interno pela borda mais grossa, para o tamanho não mudar", () => {
        const declarations = declarationsIn(baseCss, active)
        const thickness = "\\(var\\(--border-width-active\\) - var\\(--border-width\\)\\)"

        assert.match(declarations, new RegExp(`padding:\\s*calc\\(var\\(--space-2\\) - ${thickness}\\)\\s+calc\\(var\\(--space-4\\) - ${thickness}\\)`))
    })

    it("o botão com foco mostra o contorno do kit", () => {
        const declarations = declarationsIn(baseCss, `${button}:focus-visible`)

        assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("a transição das três cores usa a duração rápida do kit", () => {
        const declarations = declarationsIn(baseCss, button)

        assert.match(declarations, /color var\(--dur-fast\) ease/)
        assert.match(declarations, /background-color var\(--dur-fast\) ease/)
        assert.match(declarations, /border-color var\(--dur-fast\) ease/)
    })

    it("a transição some com o movimento reduzido do sistema e da página", () => {
        assert.match(declarationsIn(reducedMotionCss, `:root:not([data-motion]) ${button}`), /transition:\s*none/)
        assert.match(declarationsIn(baseCss, `:root[data-motion="reduced"] ${button}`), /transition:\s*none/)
    })

    it("nas cores forçadas, o ativo usa Highlight e ButtonText e o repouso usa ButtonText", () => {
        const activeDeclarations = declarationsIn(forcedColorsCss, active)

        assert.match(activeDeclarations, /border-color:\s*Highlight/)
        assert.match(activeDeclarations, /color:\s*ButtonText/)
        assert.match(declarationsIn(forcedColorsCss, button), /border-color:\s*ButtonText/)
    })

    it("não usa valor fixo de cor ou medida no bloco, além do peso da fonte", () => {
        const block = [".uk-filter-group", button, active].map((selector) => declarationsIn(baseCss, selector)).join("\n")

        assert.doesNotMatch(block, /#[0-9a-f]{3,8}\b|\b\d+(\.\d+)?(px|rem|em)\b/i)
    })
})

describe("estilo do FilterGroup no formato que rola", () => {
    const scroll = ".uk-filter-group--scroll"
    const scrollButton = `${scroll} ${button}`

    it("no formato que rola os filtros ficam em uma linha com rolagem lateral", () => {
        const declarations = declarationsIn(baseCss, scroll)

        assert.match(declarations, /flex-wrap:\s*nowrap/)
        assert.match(declarations, /overflow-x:\s*auto/)
    })

    it("o formato que rola não declara rolagem suave", () => {
        assert.doesNotMatch(declarationsIn(baseCss, scroll), /scroll-behavior/)
    })

    it("o formato que rola deixa folga igual ao contorno de foco mais o afastamento, para o contorno não ser cortado", () => {
        const declarations = declarationsIn(baseCss, scroll)

        assert.match(declarations, /padding:\s*calc\(var\(--border-width-active\) \+ var\(--focus-offset\)\)/)
    })

    it("os botões do formato que rola não encolhem e o rótulo não quebra", () => {
        const declarations = declarationsIn(baseCss, scrollButton)

        assert.match(declarations, /flex-shrink:\s*0/)
        assert.match(declarations, /white-space:\s*nowrap/)
    })

    it("o formato que rola não esconde a barra de rolagem", () => {
        const declarations = declarationsIn(baseCss, scroll)

        assert.doesNotMatch(declarations, /scrollbar-width|display:\s*none/)
    })

    it("a regra base do grupo continua sem rolagem", () => {
        assert.doesNotMatch(declarationsIn(baseCss, ".uk-filter-group"), /overflow|nowrap/)
    })

    it("o formato que rola não cria regra própria de transição, de cores forçadas nem de movimento reduzido", () => {
        for (const source of [hoverCss, forcedColorsCss, reducedMotionCss]) {
            assert.doesNotMatch(source, /uk-filter-group--scroll/)
        }
    })
})
