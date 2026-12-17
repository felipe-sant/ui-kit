import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const baseCss = removeMediaBlocks(css)

const declarationsIn = (source: string, selector: string): string => {
    const rule = findRules(source).find((candidate) => candidate.selectors.join() === selector)
    assert.ok(rule, `regra ${selector} não encontrada`)
    return rule.declarations
}

describe("estilo do ChipsSkeleton", () => {
    it("o contêiner é flexível, quebra a linha e usa o espaço entre chips do kit", () => {
        const declarations = declarationsIn(baseCss, ".uk-chips-skeleton")

        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /flex-wrap:\s*wrap/)
        assert.match(declarations, /gap:\s*var\(--space-2\)/)
    })

    it("cada chip tem a altura mínima de toque e a largura do espaço de 4rem", () => {
        const declarations = declarationsIn(baseCss, ".uk-chips-skeleton .uk-skeleton")

        assert.match(declarations, /height:\s*var\(--hit-min\)/)
        assert.match(declarations, /width:\s*var\(--space-16\)/)
    })

    it("não usa valor fixo de medida no bloco", () => {
        const block = [".uk-chips-skeleton", ".uk-chips-skeleton .uk-skeleton"].map((selector) => declarationsIn(baseCss, selector)).join("\n")

        assert.doesNotMatch(block, /\b\d+(\.\d+)?(px|rem|em)\b/)
    })

    it("não redefine a animação do Skeleton: o brilho e o movimento reduzido continuam os dele", () => {
        const block = [".uk-chips-skeleton", ".uk-chips-skeleton .uk-skeleton"].map((selector) => declarationsIn(baseCss, selector)).join("\n")

        assert.doesNotMatch(block, /animation/)
        assert.match(declarationsIn(baseCss, ".uk-skeleton"), /animation:\s*uk-shimmer var\(--dur-shimmer\) linear infinite/)
        assert.match(declarationsIn(baseCss, ':root[data-motion="reduced"] .uk-skeleton'), /animation:\s*none/)
    })
})
