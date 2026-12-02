import assert from "node:assert/strict"
import { describe, it } from "node:test"
import rewriteInternalAliases from "#src/build/rewriteInternalAliases.ts"

describe("rewriteInternalAliases", () => {
    it("troca o apelido interno pelo caminho relativo .js a partir da pasta do arquivo", () => {
        const declaration = 'import type B from "#src/components/B.ts";\nexport { c } from "#src/lib/c.tsx";'

        assert.equal(
            rewriteInternalAliases(declaration, "components/A.d.ts"),
            'import type B from "./B.js";\nexport { c } from "../lib/c.js";'
        )
    })

    it("usa ./ para arquivo na raiz da saída", () => {
        assert.equal(
            rewriteInternalAliases('export { b } from "#src/components/B.ts";', "index.d.ts"),
            'export { b } from "./components/B.js";'
        )
    })

    it("lê import() de tipo", () => {
        assert.equal(
            rewriteInternalAliases('type T = import("#src/x/y.ts").Y;', "x/z.d.ts"),
            'type T = import("./y.js").Y;'
        )
    })

    it("não mexe em pacotes externos, em caminhos relativos nem em outros apelidos", () => {
        const declaration = 'import "react";\nimport a from "./a.js";\nimport t from "#tokens/tokens.json";'

        assert.equal(rewriteInternalAliases(declaration, "index.d.ts"), declaration)
    })
})
