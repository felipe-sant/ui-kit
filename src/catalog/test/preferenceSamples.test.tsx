import { act, fireEvent, render, screen, within } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import buildCatalogHtml from "../buildCatalogHtml.ts"
import type ComponentSample from "../ComponentSample.ts"
import componentSamples from "../componentSamples.tsx"
import hydrateComponentSamples from "../hydrateComponentSamples.tsx"
import { catalogMotionStore, catalogThemeStore } from "../preferenceStores.ts"
import { catalogHeaderThemeSample } from "../preferenceSamples.tsx"
import renderComponentSamples from "../renderComponentSamples.tsx"

const sampleNamed = (name: string): ComponentSample => {
    const sample = componentSamples.find((candidate) => candidate.name === name)
    if (!sample) {
        throw new Error(`amostra ${name} não encontrada`)
    }
    return sample
}

const radioNamed = (name: string, scope: HTMLElement = document.body) => within(scope).getByRole("radio", { name })

describe("amostras dos controles de tema e de movimento", () => {
    afterEach(() => {
        catalogThemeStore.set("system")
        catalogMotionStore.set("system")
        window.localStorage.clear()
        document.documentElement.removeAttribute("data-theme")
        document.documentElement.removeAttribute("data-motion")
        document.body.innerHTML = ""
    })

    it("a amostra do controle de tema só ícone escolhe escuro e a página fica com o tema escuro", () => {
        render(sampleNamed("theme-toggle-icon").render())

        fireEvent.click(radioNamed("Escuro"))

        expect(document.documentElement.getAttribute("data-theme")).toBe("dark")
        expect(radioNamed("Escuro").getAttribute("aria-checked")).toBe("true")
        expect(screen.getByText("Escolha atual: escuro")).toBeTruthy()
    })

    it("a amostra do controle de tema com texto mostra os nomes e troca o tema da página", () => {
        render(sampleNamed("theme-toggle-labeled").render())

        expect(radioNamed("Claro").textContent).toBe("Claro")
        fireEvent.click(radioNamed("Claro"))

        expect(document.documentElement.getAttribute("data-theme")).toBe("light")
    })

    it("lembra a escolha de tema no navegador com o mesmo nome que o catálogo já usa", () => {
        render(sampleNamed("theme-toggle-icon").render())

        fireEvent.click(radioNamed("Escuro"))
        expect(window.localStorage.getItem("ui-kit-catalog-theme")).toBe("dark")

        fireEvent.click(radioNamed("Sistema"))
        expect(window.localStorage.getItem("ui-kit-catalog-theme")).toBe("auto")
        expect(document.documentElement.hasAttribute("data-theme")).toBe(false)
    })

    it("o controle do cabeçalho e as amostras de tema ficam sempre com a mesma escolha", () => {
        render(
            <>
                <div data-testid="header">{catalogHeaderThemeSample.render()}</div>
                <div data-testid="sample">{sampleNamed("theme-toggle-labeled").render()}</div>
            </>
        )

        fireEvent.click(radioNamed("Escuro", screen.getByTestId("header")))

        expect(radioNamed("Escuro", screen.getByTestId("sample")).getAttribute("aria-checked")).toBe("true")
    })

    it("a amostra do controle de movimento reduz o movimento da página e volta ao sistema", () => {
        render(sampleNamed("motion-toggle-icon").render())
        const button = screen.getByRole("button", { name: "Movimento reduzido" })

        fireEvent.click(button)
        expect(document.documentElement.getAttribute("data-motion")).toBe("reduced")
        expect(button.getAttribute("aria-pressed")).toBe("true")
        expect(screen.getByText("Escolha atual: reduzido")).toBeTruthy()

        fireEvent.click(button)
        expect(document.documentElement.hasAttribute("data-motion")).toBe(false)
        expect(screen.getByText("Escolha atual: sistema")).toBeTruthy()
    })

    it("as duas amostras de movimento ficam sempre com a mesma escolha", () => {
        render(
            <>
                {sampleNamed("motion-toggle-icon").render()}
                {sampleNamed("motion-toggle-labeled").render()}
            </>
        )

        const [firstButton] = screen.getAllByRole("button", { name: "Movimento reduzido" })
        expect(firstButton).toBeDefined()
        if (firstButton) {
            fireEvent.click(firstButton)
        }

        screen.getAllByRole("button", { name: "Movimento reduzido" }).forEach((button) => {
            expect(button.getAttribute("aria-pressed")).toBe("true")
        })
    })

    it("a página gerada ativa o cabeçalho e as amostras sem aviso de diferença", async () => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
        const samples = [catalogHeaderThemeSample, ...componentSamples]
        const [headerMarkup] = renderComponentSamples([catalogHeaderThemeSample])
        const html = buildCatalogHtml({}, [], renderComponentSamples(componentSamples), headerMarkup?.markup)
        const generated = new DOMParser().parseFromString(html, "text/html")
        document.body.innerHTML = `${generated.querySelector("header")?.outerHTML}${generated.querySelector("main")?.outerHTML}`

        await act(async () => {
            hydrateComponentSamples(document, samples)
        })

        expect(consoleError).not.toHaveBeenCalled()
        const header = document.querySelector("header")
        expect(header).not.toBeNull()
        if (header) {
            expect(within(header).getByRole("radiogroup", { name: "Tema" })).toBeTruthy()
        }
        consoleError.mockRestore()
    })

    it("a página gerada traz o controle de tema no cabeçalho e nenhum botão de tema antigo", () => {
        const [headerMarkup] = renderComponentSamples([catalogHeaderThemeSample])
        const html = buildCatalogHtml({}, [], [], headerMarkup?.markup)

        expect(html).toContain('role="radiogroup"')
        expect(html).not.toMatch(/<button[^>]*data-theme-choice/)
    })
})
