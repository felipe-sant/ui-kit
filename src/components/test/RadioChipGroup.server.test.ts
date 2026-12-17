import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "RadioChipGroup.tsx")

describe("RadioChipGroup no servidor", () => {
    it("renderiza sem janela de navegador, com a legenda e a opção marcada", async () => {
        const html = await renderOnServer(componentPath, "default", {
            legend: "Idioma",
            options: [
                { value: "pt", label: "Português" },
                { value: "en", label: "Inglês" }
            ],
            value: "en",
            onChange: () => {}
        })

        assert.match(html, /<fieldset[^>]*>/)
        assert.match(html, /<legend[^>]*>Idioma<\/legend>/)
        assert.match(html, /<input[^>]*type="radio"[^>]*checked=""[^>]*value="en"\/>/)
        assert.equal(html.match(/checked=""/g)?.length, 1)
        assert.match(html, /Português/)
        assert.match(html, /Inglês/)
    })
})
