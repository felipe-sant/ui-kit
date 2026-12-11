import assert from "node:assert/strict"
import { describe, it } from "node:test"

import dropRawHtmlContent from "../dropRawHtmlContent.ts"

type ImageTree = { type: string; children: { type: string; alt: string }[] }

const LONG_ALTERNATIVE_LENGTH = 2001

const cleanAlternative = (alternative: string): string => {
    const tree: ImageTree = { type: "root", children: [{ type: "image", alt: alternative }] }
    dropRawHtmlContent()(tree)
    return tree.children[0]?.alt ?? ""
}

describe("texto alternativo da imagem", () => {
    it("mantém a limpeza por marcação nos textos curtos", () => {
        assert.equal(cleanAlternative("a <script>S</script> b <!-- c --> d"), "a b d")
    })

    it("nos textos longos tira só os sinais de menor e de maior e mantém o conteúdo de script", () => {
        const padding = "z".repeat(LONG_ALTERNATIVE_LENGTH)

        assert.equal(cleanAlternative(`a <script>S</script> ${padding}`), `a scriptS/script ${padding}`)
    })

    it("não deixa sinal de marcação em texto longo com aberturas sem fechar", () => {
        const alternative = cleanAlternative(`a ${"<a ".repeat(8000)}`)

        assert.ok(!alternative.includes("<"))
        assert.ok(!alternative.includes(">"))
    })

    it("não deixa sinal de marcação com aspas e comentário sem fechar", () => {
        const alternative = cleanAlternative(`${'<a "'.repeat(4000)}${"<!-- ".repeat(4000)}>`)

        assert.ok(!alternative.includes("<"))
        assert.ok(!alternative.includes(">"))
    })
})
