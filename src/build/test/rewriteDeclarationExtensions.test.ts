import assert from "node:assert/strict"
import { describe, it } from "node:test"
import rewriteDeclarationExtensions from "#src/build/rewriteDeclarationExtensions.ts"

describe("rewriteDeclarationExtensions", () => {
    it("troca .ts por .js em exports e imports relativos", () => {
        const declaration = 'export { x } from "./x.ts";\nimport type Y from "../y.tsx";\nexport * from "./z/index.ts";'

        assert.equal(
            rewriteDeclarationExtensions(declaration),
            'export { x } from "./x.js";\nimport type Y from "../y.js";\nexport * from "./z/index.js";'
        )
    })

    it("não mexe em pacotes externos nem em texto sem extensão relativa", () => {
        const declaration = 'import type { A } from "react";\nimport b from "pkg/file.ts";\nexport {};'

        assert.equal(rewriteDeclarationExtensions(declaration), declaration)
    })

    it("não mexe em especificadores que já terminam em .js", () => {
        const declaration = 'export { z } from "./z.js";\nimport type Y from "../y.js";'

        assert.equal(rewriteDeclarationExtensions(declaration), declaration)
    })

    it("lê import() de tipo", () => {
        assert.equal(
            rewriteDeclarationExtensions('type T = import("./a.ts").A;'),
            'type T = import("./a.js").A;'
        )
    })
})
