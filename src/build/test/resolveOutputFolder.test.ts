import assert from "node:assert/strict"
import { resolve } from "node:path"
import { describe, it } from "node:test"
import resolveOutputFolder from "#src/build/resolveOutputFolder.ts"

describe("resolveOutputFolder", () => {
    it("usa a pasta dist do projeto quando nenhuma pasta é informada", () => {
        assert.equal(resolveOutputFolder("/projeto", undefined), "/projeto/dist")
    })

    it("resolve a pasta informada a partir da pasta de execução", () => {
        assert.equal(resolveOutputFolder("/projeto", "saida"), resolve("saida"))
    })
})
