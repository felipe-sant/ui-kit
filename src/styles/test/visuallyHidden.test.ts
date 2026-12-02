import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

const componentsStylesPath = join(import.meta.dirname, "..", "components.css")

describe("uk-visually-hidden", () => {
    it("esconde o texto da tela e o mantém para o leitor de tela", () => {
        const css = readFileSync(componentsStylesPath, "utf8")
        const rule = css.match(/\.uk-visually-hidden\s*\{([^}]*)\}/)

        assert.ok(rule)
        assert.match(rule[1] ?? "", /position:\s*absolute/)
        assert.match(rule[1] ?? "", /width:\s*1px/)
        assert.match(rule[1] ?? "", /height:\s*1px/)
        assert.match(rule[1] ?? "", /clip-path:\s*inset\(50%\)/)
        assert.match(rule[1] ?? "", /overflow:\s*hidden/)
    })
})
