import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const componentPath = join(import.meta.dirname, "..", "MotionToggle.tsx")

const props = {
    onChange: () => {},
    label: "Movimento reduzido"
}

const variants = ["icon", "labeled"]

const expectations = [
    { value: "reduced", pressed: "true" },
    { value: "full", pressed: "false" },
    { value: "system", pressed: "false" }
]

describe("MotionToggle no servidor", () => {
    it("renderiza sem janela nem documento", async () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")

        const html = await renderOnServer(componentPath, "default", { ...props, value: "system" })

        assert.match(html, /<button[^>]*type="button"/)
    })

    for (const variant of variants) {
        for (const { value, pressed } of expectations) {
            it(`desenha o formato ${variant} com o valor ${value} e pressionado ${pressed}`, async () => {
                const html = await renderOnServer(componentPath, "default", { ...props, value, variant })

                assert.match(html, new RegExp(`aria-pressed="${pressed}"`))
                if (variant === "icon") {
                    assert.match(html, /aria-label="Movimento reduzido"/)
                } else {
                    assert.match(html, />(<svg.*?<\/svg>)?Movimento reduzido<\/button>/)
                }
            })
        }
    }
})
