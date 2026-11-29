import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { JSDOM } from "jsdom"
import initThemeSwitcher from "#src/catalog/initThemeSwitcher.ts"

const STORAGE_KEY = "theme-test"
const OPTIONS = { storageKey: STORAGE_KEY, choices: ["auto", "light", "dark"], automaticChoice: "auto" }

const BUTTONS_HTML = `
    <button data-theme-choice="auto"></button>
    <button data-theme-choice="light"></button>
    <button data-theme-choice="dark"></button>
`

interface CreatePageOptions {
    savedChoice?: string
    html?: string
    storageFailsOnRead?: boolean
    storageFailsOnWrite?: boolean
}

const createPage = ({ savedChoice, html = BUTTONS_HTML, storageFailsOnRead, storageFailsOnWrite }: CreatePageOptions = {}) => {
    const writes: string[] = []
    const dom = new JSDOM(`<!doctype html><html><body>${html}</body></html>`, {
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
            if (storageFailsOnWrite) {
                Object.defineProperty(window.Storage.prototype, "setItem", {
                    value() {
                        throw new Error("armazenamento cheio")
                    }
                })
            } else {
                const originalSetItem = window.Storage.prototype.setItem
                Object.defineProperty(window.Storage.prototype, "setItem", {
                    value(this: Storage, key: string, value: string) {
                        writes.push(value)
                        originalSetItem.call(this, key, value)
                    }
                })
            }
        }
    })
    const { document } = dom.window
    const pressedChoices = () =>
        [...document.querySelectorAll<HTMLButtonElement>("[data-theme-choice]")]
            .filter((button) => button.getAttribute("aria-pressed") === "true")
            .map((button) => button.dataset["themeChoice"])
    const click = (choice: string) => document.querySelector<HTMLButtonElement>(`[data-theme-choice="${choice}"]`)?.click()
    return { dom, document, writes, pressedChoices, click }
}

describe("initThemeSwitcher", () => {
    it("usa o modo automático quando nada foi salvo", () => {
        const page = createPage()

        initThemeSwitcher(page.document, OPTIONS)

        assert.equal(page.document.documentElement.hasAttribute("data-theme"), false)
        assert.deepEqual(page.pressedChoices(), ["auto"])
    })

    it("aplica a escolha salva", () => {
        const page = createPage({ savedChoice: "dark" })

        initThemeSwitcher(page.document, OPTIONS)

        assert.equal(page.document.documentElement.getAttribute("data-theme"), "dark")
        assert.deepEqual(page.pressedChoices(), ["dark"])
    })

    it("ignora a escolha salva que não existe e usa o modo automático", () => {
        const page = createPage({ savedChoice: "foo" })

        initThemeSwitcher(page.document, OPTIONS)

        assert.equal(page.document.documentElement.hasAttribute("data-theme"), false)
        assert.deepEqual(page.pressedChoices(), ["auto"])
    })

    it("usa o modo automático quando o armazenamento do navegador está bloqueado", () => {
        const page = createPage({ storageFailsOnRead: true })

        initThemeSwitcher(page.document, OPTIONS)

        assert.equal(page.document.documentElement.hasAttribute("data-theme"), false)
        assert.deepEqual(page.pressedChoices(), ["auto"])
    })

    it("aplica e salva a escolha feita no clique", () => {
        const page = createPage()
        initThemeSwitcher(page.document, OPTIONS)

        page.click("dark")

        assert.equal(page.document.documentElement.getAttribute("data-theme"), "dark")
        assert.deepEqual(page.pressedChoices(), ["dark"])
        assert.equal(page.dom.window.localStorage.getItem(STORAGE_KEY), "dark")
    })

    it("remove o atributo de tema ao voltar para o modo automático", () => {
        const page = createPage({ savedChoice: "dark" })
        initThemeSwitcher(page.document, OPTIONS)

        page.click("auto")

        assert.equal(page.document.documentElement.hasAttribute("data-theme"), false)
        assert.equal(page.dom.window.localStorage.getItem(STORAGE_KEY), "auto")
    })

    it("aplica a escolha mesmo quando não consegue salvar", () => {
        const page = createPage({ storageFailsOnWrite: true })
        initThemeSwitcher(page.document, OPTIONS)

        page.click("light")

        assert.equal(page.document.documentElement.getAttribute("data-theme"), "light")
        assert.deepEqual(page.pressedChoices(), ["light"])
    })

    it("aplica a escolha salva antes de os botões existirem e liga os botões na segunda chamada", () => {
        const page = createPage({ savedChoice: "dark", html: "" })
        initThemeSwitcher(page.document, OPTIONS)
        assert.equal(page.document.documentElement.getAttribute("data-theme"), "dark")

        page.document.body.innerHTML = BUTTONS_HTML
        initThemeSwitcher(page.document, OPTIONS)

        assert.deepEqual(page.pressedChoices(), ["dark"])
        page.click("light")
        assert.equal(page.document.documentElement.getAttribute("data-theme"), "light")
    })

    it("salva uma vez só por clique mesmo quando é iniciado duas vezes", () => {
        const page = createPage()
        initThemeSwitcher(page.document, OPTIONS)
        initThemeSwitcher(page.document, OPTIONS)

        page.click("dark")

        assert.deepEqual(page.writes, ["dark"])
    })
})
