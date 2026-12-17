import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { JSDOM } from "jsdom"
import initThemeSwitcher from "#src/catalog/initThemeSwitcher.ts"

const STORAGE_KEY = "theme-test"
const OPTIONS = { storageKey: STORAGE_KEY, choices: ["auto", "light", "dark"], automaticChoice: "auto" }

interface CreatePageOptions {
    savedChoice?: string
    storageFailsOnRead?: boolean
}

const createPage = ({ savedChoice, storageFailsOnRead }: CreatePageOptions = {}): Document => {
    const dom = new JSDOM("<!doctype html><html><body></body></html>", {
        url: "http://localhost/",
        beforeParse(window) {
            if (savedChoice !== undefined) {
                window.localStorage.setItem(STORAGE_KEY, savedChoice)
            }
            if (storageFailsOnRead) {
                Object.defineProperty(window, "localStorage", {
                    get() {
                        throw new Error("armazenamento bloqueado")
                    }
                })
            }
        }
    })
    return dom.window.document
}

describe("initThemeSwitcher", () => {
    it("usa o modo automático quando nada foi salvo", () => {
        const document = createPage()

        initThemeSwitcher(document, OPTIONS)

        assert.equal(document.documentElement.hasAttribute("data-theme"), false)
    })

    it("aplica a escolha salva", () => {
        const document = createPage({ savedChoice: "dark" })

        initThemeSwitcher(document, OPTIONS)

        assert.equal(document.documentElement.getAttribute("data-theme"), "dark")
    })

    it("ignora a escolha salva que não existe e usa o modo automático", () => {
        const document = createPage({ savedChoice: "foo" })

        initThemeSwitcher(document, OPTIONS)

        assert.equal(document.documentElement.hasAttribute("data-theme"), false)
    })

    it("usa o modo automático quando o armazenamento do navegador está bloqueado", () => {
        const document = createPage({ storageFailsOnRead: true })

        initThemeSwitcher(document, OPTIONS)

        assert.equal(document.documentElement.hasAttribute("data-theme"), false)
    })

    it("tira o atributo de tema quando a escolha salva é o modo automático", () => {
        const document = createPage({ savedChoice: "auto" })
        document.documentElement.setAttribute("data-theme", "dark")

        initThemeSwitcher(document, OPTIONS)

        assert.equal(document.documentElement.hasAttribute("data-theme"), false)
    })
})
