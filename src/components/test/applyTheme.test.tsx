import { describe, expect, it } from "vitest"
import applyTheme from "../preference/applyTheme.ts"

describe("applyTheme", () => {
    it("aplicar claro põe o atributo de tema claro na raiz", () => {
        const root = document.createElement("html")
        applyTheme(root, "light")
        expect(root.getAttribute("data-theme")).toBe("light")
    })

    it("aplicar escuro põe o atributo de tema escuro na raiz", () => {
        const root = document.createElement("html")
        applyTheme(root, "dark")
        expect(root.getAttribute("data-theme")).toBe("dark")
    })

    it("aplicar sistema tira o atributo de tema da raiz", () => {
        const root = document.createElement("html")
        root.setAttribute("data-theme", "dark")
        applyTheme(root, "system")
        expect(root.hasAttribute("data-theme")).toBe(false)
    })

    it("aplicar sistema numa raiz sem atributo não cria atributo", () => {
        const root = document.createElement("html")
        applyTheme(root, "system")
        expect(root.hasAttribute("data-theme")).toBe(false)
    })

    it("aplicar o valor que já está na raiz não escreve de novo no atributo", () => {
        const root = document.createElement("html")
        root.setAttribute("data-theme", "dark")
        const observer = new MutationObserver(() => {})
        observer.observe(root, { attributes: true })

        applyTheme(root, "dark")

        expect(observer.takeRecords()).toHaveLength(0)
        observer.disconnect()
    })
})
