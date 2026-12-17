import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "ThemeToggle.tsx")

const props = {
    onChange: () => {},
    label: "Tema",
    lightLabel: "Claro",
    darkLabel: "Escuro",
    systemLabel: "Sistema"
}

const variants = ["icon", "labeled"]

const selections = [
    { value: "light", checkedLabel: "Claro" },
    { value: "dark", checkedLabel: "Escuro" },
    { value: "system", checkedLabel: "Sistema" }
]

const radioButtons = (html: string): string[] => html.match(/<button[^>]*role="radio"[^>]*>/g) ?? []

describe("ThemeToggle no servidor", () => {
    it("renderiza sem janela nem documento e com o grupo de rádio", async () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")

        const html = await renderOnServer(componentPath, "default", { ...props, value: "dark" })

        assert.match(html, /<div[^>]*role="radiogroup"[^>]*aria-label="Tema"/)
        assert.equal(radioButtons(html).length, 3)
    })

    for (const variant of variants) {
        for (const { value, checkedLabel } of selections) {
            it(`desenha o formato ${variant} com o valor ${value} e só essa opção selecionada`, async () => {
                const html = await renderOnServer(componentPath, "default", { ...props, value, variant })
                const buttons = radioButtons(html)
                const checked = buttons.filter((button) => button.includes('aria-checked="true"'))

                assert.equal(checked.length, 1)
                assert.equal(buttons.filter((button) => button.includes('aria-checked="false"')).length, 2)
                if (variant === "icon") {
                    assert.match(checked.join(""), new RegExp(`aria-label="${checkedLabel}"`))
                } else {
                    assert.match(html, new RegExp(`aria-checked="true"[^>]*>(<svg.*?</svg>)?${checkedLabel}</button>`))
                }
            })
        }
    }
})
