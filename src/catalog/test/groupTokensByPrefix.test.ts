import assert from "node:assert/strict"
import { describe, it } from "node:test"
import groupTokensByPrefix from "#src/catalog/groupTokensByPrefix.ts"

describe("groupTokensByPrefix", () => {
    it("agrupa os tokens pela primeira parte do nome", () => {
        const groups = groupTokensByPrefix([{ name: "bg-page" }, { name: "text-body" }, { name: "bg-raised" }])

        assert.deepEqual(
            groups.map((group) => [group.prefix, group.tokens.map((token) => token.name)]),
            [
                ["bg", ["bg-page", "bg-raised"]],
                ["text", ["text-body"]]
            ]
        )
    })

    it("mantém os grupos na ordem em que aparecem pela primeira vez", () => {
        const groups = groupTokensByPrefix([{ name: "text-body" }, { name: "bg-page" }, { name: "text-weak" }])

        assert.deepEqual(
            groups.map((group) => group.prefix),
            ["text", "bg"]
        )
    })

    it("usa o nome inteiro como grupo quando o token não tem hífen", () => {
        const groups = groupTokensByPrefix([{ name: "overlay" }])

        assert.deepEqual(
            groups.map((group) => group.prefix),
            ["overlay"]
        )
    })

    it("mantém os outros campos do token", () => {
        const groups = groupTokensByPrefix([{ name: "bg-page", usage: "Fundo da página" }])

        assert.equal(groups[0]?.tokens[0]?.usage, "Fundo da página")
    })

    it("devolve lista vazia quando não há tokens", () => {
        assert.deepEqual(groupTokensByPrefix([]), [])
    })
})
