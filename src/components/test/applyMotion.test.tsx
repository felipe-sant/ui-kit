import { describe, expect, it } from "vitest"
import applyMotion from "../preference/applyMotion.ts"

describe("applyMotion", () => {
    it("aplicar reduzido põe o atributo de movimento reduzido na raiz", () => {
        const root = document.createElement("html")
        applyMotion(root, "reduced")
        expect(root.getAttribute("data-motion")).toBe("reduced")
    })

    it("aplicar normal põe o atributo de movimento normal, que vence o sistema", () => {
        const root = document.createElement("html")
        applyMotion(root, "full")
        expect(root.getAttribute("data-motion")).toBe("full")
    })

    it("aplicar sistema tira o atributo de movimento da raiz", () => {
        const root = document.createElement("html")
        root.setAttribute("data-motion", "reduced")
        applyMotion(root, "system")
        expect(root.hasAttribute("data-motion")).toBe(false)
    })
})
