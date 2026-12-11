import { renderToString } from "react-dom/server"
import { act, fireEvent, screen, within } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import buildCatalogHtml from "../buildCatalogHtml.ts"
import type ComponentSample from "../ComponentSample.ts"
import componentSamples from "../componentSamples.tsx"
import hydrateComponentSamples from "../hydrateComponentSamples.tsx"

const hydrateSample = async (name: string) => {
    const samples: ComponentSample[] = componentSamples.filter((sample) => sample.name === name)
    expect(samples).toHaveLength(1)
    const html = buildCatalogHtml(
        {},
        [],
        samples.map(({ name: sampleName, title, legend, render }) => ({
            name: sampleName,
            title,
            legend,
            markup: renderToString(render())
        }))
    )
    const generated = new DOMParser().parseFromString(html, "text/html")
    document.body.innerHTML = generated.querySelector("main")?.innerHTML ?? ""
    await act(async () => {
        hydrateComponentSamples(document, samples)
    })
}

describe("amostras interativas do catálogo", () => {
    afterEach(() => {
        document.body.innerHTML = ""
        document.body.className = ""
    })

    describe("diálogo", () => {
        it("abre ao acionar o botão", async () => {
            await hydrateSample("modal")

            expect(screen.queryByRole("dialog")).toBeNull()
            fireEvent.click(screen.getByRole("button", { name: "Abrir diálogo" }))

            expect(screen.getByRole("dialog", { name: "Exemplo de diálogo" })).toBeTruthy()
        })

        it("fecha com Esc e devolve o foco ao botão que abriu", async () => {
            await hydrateSample("modal")
            const opener = screen.getByRole("button", { name: "Abrir diálogo" })
            opener.focus()
            fireEvent.click(opener)

            fireEvent.keyDown(document, { key: "Escape" })

            expect(screen.queryByRole("dialog")).toBeNull()
            expect(document.activeElement).toBe(opener)
        })

        it("fecha pelo botão de fechar", async () => {
            await hydrateSample("modal")
            fireEvent.click(screen.getByRole("button", { name: "Abrir diálogo" }))

            fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Fechar" }))

            expect(screen.queryByRole("dialog")).toBeNull()
        })
    })

    describe("ampliação de imagem", () => {
        it("abre com três imagens e navega pelas setas e pelos botões", async () => {
            await hydrateSample("lightbox")
            fireEvent.click(screen.getByRole("button", { name: "Abrir ampliação" }))
            const lightbox = screen.getByRole("dialog", { name: "Galeria de exemplo" })

            expect(within(lightbox).getByText("1 de 3")).toBeTruthy()
            fireEvent.keyDown(document, { key: "ArrowRight" })
            expect(within(lightbox).getByText("2 de 3")).toBeTruthy()
            fireEvent.click(within(lightbox).getByRole("button", { name: "Próxima imagem" }))
            expect(within(lightbox).getByText("3 de 3")).toBeTruthy()
            fireEvent.click(within(lightbox).getByRole("button", { name: "Próxima imagem" }))
            expect(within(lightbox).getByText("1 de 3")).toBeTruthy()
        })

        it("fecha com Esc", async () => {
            await hydrateSample("lightbox")
            fireEvent.click(screen.getByRole("button", { name: "Abrir ampliação" }))

            fireEvent.keyDown(document, { key: "Escape" })

            expect(screen.queryByRole("dialog")).toBeNull()
        })

        it("reabre na primeira imagem depois de navegar", async () => {
            await hydrateSample("lightbox")
            fireEvent.click(screen.getByRole("button", { name: "Abrir ampliação" }))
            fireEvent.keyDown(document, { key: "ArrowRight" })
            fireEvent.keyDown(document, { key: "Escape" })

            fireEvent.click(screen.getByRole("button", { name: "Abrir ampliação" }))

            expect(screen.getByText("1 de 3")).toBeTruthy()
        })
    })

    describe("menu suspenso", () => {
        it("abre, anda pelas setas e avisa a escolha na própria página", async () => {
            await hydrateSample("dropdown-menu")
            fireEvent.click(screen.getByRole("button", { name: "Ações" }))

            const [first, second] = screen.getAllByRole("menuitem")
            if (first === undefined || second === undefined) {
                throw new Error("O menu do catálogo deveria ter pelo menos duas opções")
            }
            expect(document.activeElement).toBe(first)
            fireEvent.keyDown(first, { key: "ArrowDown" })
            expect(document.activeElement).toBe(second)
            fireEvent.click(second)

            expect(screen.getByRole("status").textContent).toContain(second.textContent)
            expect(screen.getByRole("button", { name: "Ações" }).getAttribute("aria-expanded")).toBe("false")
        })

        it("começa sem nenhuma escolha avisada", async () => {
            await hydrateSample("dropdown-menu")

            expect(screen.getByRole("status").textContent).toBe("")
        })
    })
})
