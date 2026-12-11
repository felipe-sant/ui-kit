import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const fullCss = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const css = removeMediaBlocks(fullCss)
const forcedColorsCss = extractMediaBlocks(fullCss, "(forced-colors: active)")

const declarationsIn = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.includes(selector))
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("uk-skip-link", () => {
    it("fica escondido fora de foco, como o texto escondido do kit, e fixo acima do cabeçalho", () => {
        const declarations = declarationsIn(css, ".uk-skip-link")

        assert.match(declarations, /position:\s*fixed/)
        assert.match(declarations, /width:\s*1px/)
        assert.match(declarations, /height:\s*1px/)
        assert.match(declarations, /clip-path:\s*inset\(50%\)/)
        assert.match(declarations, /overflow:\s*hidden/)
        assert.match(declarations, /z-index:\s*\d+/)
    })

    it("fica no canto superior esquerdo, com margem do kit, e com foco aparece", () => {
        const base = declarationsIn(css, ".uk-skip-link")
        const declarations = declarationsIn(css, ".uk-skip-link:focus")

        assert.match(base, /top:\s*var\(--space-4\)/)
        assert.match(base, /left:\s*var\(--space-4\)/)
        assert.match(declarations, /clip-path:\s*none/)
        assert.match(declarations, /width:\s*auto/)
        assert.match(declarations, /height:\s*auto/)
    })

    it("com foco tem o visual do botão principal", () => {
        const declarations = declarationsIn(css, ".uk-skip-link:focus")

        assert.match(declarations, /background-image:\s*var\(--brand-gradient\)/)
        assert.match(declarations, /color:\s*var\(--brand-ink\)/)
    })

    it("tem a área de toque mínima do kit", () => {
        assert.match(declarationsIn(css, ".uk-skip-link:focus"), /min-height:\s*var\(--hit-min\)/)
    })

    it("mostra o contorno de foco do kit sem depender de estilo de quem usa", () => {
        const declarations = declarationsIn(css, ".uk-skip-link:focus-visible")

        assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("não tem sublinhado", () => {
        assert.match(declarationsIn(css, ".uk-skip-link:focus"), /text-decoration:\s*none/)
    })

    it("no alto contraste ganha borda de 1px na cor de botão do sistema", () => {
        assert.match(declarationsIn(forcedColorsCss, ".uk-skip-link:focus"), /border:\s*var\(--border-width\) solid ButtonText/)
    })
})
