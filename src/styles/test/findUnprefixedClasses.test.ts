import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import findUnprefixedClasses from "#src/styles/findUnprefixedClasses.ts"

const componentsStylesPath = join(import.meta.dirname, "..", "components.css")

describe("findUnprefixedClasses", () => {
    it("devolve as classes sem prefixo de um CSS com seletores mistos", () => {
        const css = ".uk-button { color: red } .button { color: blue } .card, .uk-card { margin: 0 }"

        assert.deepEqual(findUnprefixedClasses(css), ["button", "card"])
    })

    it("devolve lista vazia para CSS vazio", () => {
        assert.deepEqual(findUnprefixedClasses(""), [])
    })

    it("devolve lista vazia para CSS só com classes uk-", () => {
        assert.deepEqual(findUnprefixedClasses(".uk-a { margin: 0 } .uk-b:hover { margin: 0 }"), [])
    })

    it("não confunde valores de declarações com classes", () => {
        const css = ".uk-a { margin: .5rem; padding: 0.875rem; background: url(fonts/x.woff2) }"

        assert.deepEqual(findUnprefixedClasses(css), [])
    })

    it("lê seletores compostos, pseudo-classes e vírgulas", () => {
        const css = "button.uk-a.bad:hover, .uk-b > .worse::before { color: red }"

        assert.deepEqual(findUnprefixedClasses(css), ["bad", "worse"])
    })

    it("lê seletores dentro de @media", () => {
        const css = "@media (min-width: .5rem) { .uk-a { color: red } .bad { color: red } }"

        assert.deepEqual(findUnprefixedClasses(css), ["bad"])
    })

    it("ignora comentários e atributos com ponto", () => {
        const css = '/* .bad */ a[href$=".pdf"].uk-a { color: red }'

        assert.deepEqual(findUnprefixedClasses(css), [])
    })

    it("acusa classes escritas como seletor de atributo sem o prefixo", () => {
        const css = '[class~="card"] { margin: 0 } [class^="btn"] { margin: 0 } [class*=" chip"] { margin: 0 } [class=tag] { margin: 0 }'

        assert.deepEqual(findUnprefixedClasses(css), ["card", "btn", "chip", "tag"])
    })

    it("aceita seletor de atributo de classe com o prefixo uk-", () => {
        const css = '[class^="uk-"], [class*=" uk-"], [class~=uk-card] { margin: 0 }'

        assert.deepEqual(findUnprefixedClasses(css), [])
    })

    it("não repete a mesma classe", () => {
        assert.deepEqual(findUnprefixedClasses(".bad { margin: 0 } .bad:hover { margin: 0 }"), ["bad"])
    })
})

describe("components.css", () => {
    it("só usa classes com o prefixo uk-", () => {
        const css = readFileSync(componentsStylesPath, "utf8")

        assert.deepEqual(findUnprefixedClasses(css), [])
    })

    it("aplica box-sizing nas classes uk-", () => {
        const css = readFileSync(componentsStylesPath, "utf8")

        assert.match(css, /\[class\^="uk-"\]|\.uk-/)
        assert.match(css, /box-sizing:\s*border-box/)
    })
})
