import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const baseCss = removeMediaBlocks(css)
const mobileCss = extractMediaBlocks(css, "(max-width: 40rem)")
const forcedColorsCss = extractMediaBlocks(css, "(forced-colors: active)")

const declarationsIn = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("estilo do LoadError", () => {
    it("o aviso usa o fundo, a borda e os cantos de perigo do kit, com o espaço interno do aviso", () => {
        const declarations = declarationsIn(baseCss, ".uk-load-error")

        assert.match(declarations, /background-color:\s*var\(--danger-surface\)/)
        assert.match(declarations, /border:\s*var\(--border-width\) solid var\(--danger-ink\)/)
        assert.match(declarations, /border-radius:\s*var\(--radius\)/)
        assert.match(declarations, /padding:\s*var\(--space-5\)/)
    })

    it("o ícone fica ao lado do texto na cor de perigo", () => {
        assert.match(declarationsIn(baseCss, ".uk-load-error"), /display:\s*flex/)
        assert.match(declarationsIn(baseCss, ".uk-load-error__icon"), /color:\s*var\(--danger-ink\)/)
    })

    it("o texto fica em coluna com o espaço entre título, descrição e botão", () => {
        const declarations = declarationsIn(baseCss, ".uk-load-error__text")

        assert.match(declarations, /flex-direction:\s*column/)
        assert.match(declarations, /gap:\s*var\(--space-2\)/)
    })

    it("o título usa a fonte de título e a cor forte do texto", () => {
        const declarations = declarationsIn(baseCss, ".uk-load-error__title")

        assert.match(declarations, /font-family:\s*var\(--font-heading\)/)
        assert.match(declarations, /color:\s*var\(--text-strong\)/)
    })

    it("a descrição usa a cor do texto do corpo", () => {
        assert.match(declarationsIn(baseCss, ".uk-load-error__description"), /color:\s*var\(--text-body\)/)
    })

    it("o botão de nova tentativa tem margem em cima", () => {
        assert.match(declarationsIn(baseCss, ".uk-load-error__retry"), /margin-top:\s*var\(--space-2\)/)
    })

    it("o aviso com foco mostra o contorno do kit", () => {
        const declarations = declarationsIn(baseCss, ".uk-load-error:focus-visible")

        assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("abaixo de 40rem o ícone fica acima do texto e o botão ocupa a largura toda", () => {
        assert.match(declarationsIn(mobileCss, ".uk-load-error"), /flex-direction:\s*column/)
        assert.match(declarationsIn(mobileCss, ".uk-load-error__text"), /align-self:\s*stretch/)
        assert.match(declarationsIn(mobileCss, ".uk-load-error__text"), /align-items:\s*stretch/)
        assert.match(declarationsIn(mobileCss, ".uk-load-error__retry"), /width:\s*100%/)
    })

    it("no modo de cores forçadas a borda usa a cor do texto do sistema", () => {
        assert.match(declarationsIn(forcedColorsCss, ".uk-load-error"), /border-color:\s*CanvasText/)
    })

    it("não usa valor fixo de cor ou medida no bloco", () => {
        const block = [".uk-load-error", ".uk-load-error__icon", ".uk-load-error__text", ".uk-load-error__title", ".uk-load-error__description", ".uk-load-error__retry"]
            .map((selector) => declarationsIn(baseCss, selector))
            .join("\n")

        assert.doesNotMatch(block, /#[0-9a-f]{3,8}\b|\b\d+px\b|rgb\(/i)
    })
})
