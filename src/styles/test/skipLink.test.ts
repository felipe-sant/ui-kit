import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = removeMediaBlocks(readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8"))

const declarationsOf = (selector: string): string => {
    const rule = findRules(css).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("uk-skip-link", () => {
    it("fica fora da vista, acima do resto da página, enquanto não tem foco", () => {
        const declarations = declarationsOf(".uk-skip-link")

        assert.match(declarations, /position:\s*fixed/)
        assert.match(declarations, /transform:\s*translateY\(-200%\)/)
        assert.match(declarations, /z-index:\s*\d+/)
    })

    it("aparece quando recebe foco", () => {
        assert.match(declarationsOf(".uk-skip-link:focus"), /transform:\s*translateY\(0\)/)
    })

    it("tem a área de toque mínima do kit", () => {
        assert.match(declarationsOf(".uk-skip-link"), /min-height:\s*var\(--hit-min\)/)
    })

    it("mostra o contorno de foco do kit sem depender de estilo de quem usa", () => {
        const declarations = declarationsOf(".uk-skip-link:focus-visible")

        assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
    })
})
