import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { effectiveValue, specificityOf } from "./specificity.ts"

describe("specificityOf", () => {
    it("conta classes, atributos e pseudoclasses como colunas do meio", () => {
        assert.deepEqual(specificityOf(".a"), [0, 1, 0])
        assert.deepEqual(specificityOf('.a[b="c"]:hover'), [0, 3, 0])
    })

    it("conta tipo e pseudoelemento como a última coluna e id como a primeira", () => {
        assert.deepEqual(specificityOf("button.a::before"), [0, 1, 2])
        assert.deepEqual(specificityOf("#x .a"), [1, 1, 0])
    })

    it("not, is e has valem o argumento mais forte, e where vale zero", () => {
        assert.deepEqual(specificityOf(".a:not(.b)"), [0, 2, 0])
        assert.deepEqual(specificityOf(".a:has(.b:checked)"), [0, 3, 0])
        assert.deepEqual(specificityOf(".a:is(.b, #c)"), [1, 1, 0])
        assert.deepEqual(specificityOf(".a:where(.b:hover)"), [0, 1, 0])
    })
})

describe("effectiveValue", () => {
    it("vence a regra mais específica, e na igualdade a que vem depois", () => {
        const css = ".a { color: red } .a.b { color: blue } .c { color: green } .c { color: black }"

        assert.equal(effectiveValue(css, [".a", ".a.b"], "color"), "blue")
        assert.equal(effectiveValue(css, [".c"], "color"), "black")
    })
})
