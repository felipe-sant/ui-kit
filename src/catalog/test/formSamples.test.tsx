import { renderToString } from "react-dom/server"
import { act, fireEvent, screen, within } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import buildCatalogHtml from "../buildCatalogHtml.ts"
import type ComponentSample from "../ComponentSample.ts"
import componentSamples from "../componentSamples.tsx"
import hydrateComponentSamples from "../hydrateComponentSamples.tsx"

const sampleNames = [
    "filter-group",
    "filter-group-single",
    "filter-group-single-optional",
    "filter-group-scroll",
    "radio-chip-group",
    "radio-chip-group-optional",
    "load-error",
    "load-error-without-description",
    "chips-skeleton",
    "chips-skeleton-custom-count",
    "search-input-empty",
    "search-input-filled"
]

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

describe("amostras interativas dos formulários e estados do catálogo", () => {
    afterEach(() => {
        document.body.innerHTML = ""
        vi.restoreAllMocks()
    })

    it.each(sampleNames)("a amostra %s existe e hidrata sem aviso de diferença entre o HTML gerado e o navegador", async (name) => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})

        await hydrateSample(name)

        expect(consoleError).not.toHaveBeenCalled()
    })

    describe("grupo de filtros", () => {
        it("liga e desliga vários filtros, cada um sem mexer nos outros", async () => {
            await hydrateSample("filter-group")
            const pressed = () => screen.getAllByRole("button", { pressed: true }).map((button) => button.textContent)
            const initial = pressed()
            expect(initial.length).toBeGreaterThan(1)

            const [inactive] = screen.getAllByRole("button", { pressed: false })
            if (inactive === undefined) {
                throw new Error("Deveria haver um filtro inativo")
            }
            fireEvent.click(inactive)
            expect(pressed()).toHaveLength(initial.length + 1)

            const [first] = screen.getAllByRole("button", { pressed: true })
            if (first === undefined) {
                throw new Error("Deveria haver um filtro ativo")
            }
            fireEvent.click(first)
            expect(pressed()).toHaveLength(initial.length)
            expect(pressed()).not.toContain(first.textContent)
        })
    })

    describe("grupo de filtros de escolha única", () => {
        const pressed = () => screen.queryAllByRole("button", { pressed: true }).map((button) => button.textContent)

        it("sem permitir nenhum, começa com um filtro ativo, troca o ativo e mantém o ativo ao clicar nele", async () => {
            await hydrateSample("filter-group-single")
            expect(pressed()).toHaveLength(1)

            const [inactive] = screen.getAllByRole("button", { pressed: false })
            if (inactive === undefined) {
                throw new Error("Deveria haver um filtro inativo")
            }
            fireEvent.click(inactive)
            expect(pressed()).toEqual([inactive.textContent])

            fireEvent.click(inactive)
            expect(pressed()).toEqual([inactive.textContent])
        })

        it("com permitir nenhum, começa sem ativo, ativa um, troca e desativa ao clicar nele", async () => {
            await hydrateSample("filter-group-single-optional")
            expect(pressed()).toEqual([])

            const [first, second] = screen.getAllByRole("button")
            if (first === undefined || second === undefined) {
                throw new Error("Deveria haver ao menos dois filtros")
            }
            fireEvent.click(first)
            expect(pressed()).toEqual([first.textContent])

            fireEvent.click(second)
            expect(pressed()).toEqual([second.textContent])

            fireEvent.click(second)
            expect(pressed()).toEqual([])
        })
    })

    describe("grupo de filtros que rola", () => {
        it("tem a classe do formato que rola e opções de sobra para passar da largura de um celular", async () => {
            await hydrateSample("filter-group-scroll")

            expect(screen.getByRole("group").classList.contains("uk-filter-group--scroll")).toBe(true)
            expect(screen.getAllByRole("button").length).toBeGreaterThanOrEqual(8)
        })
    })

    describe("chips exclusivos", () => {
        it("no padrão troca a opção e nunca fica sem marcada", async () => {
            await hydrateSample("radio-chip-group")
            const radios = screen.getAllByRole<HTMLInputElement>("radio")
            const checkedIndex = () => radios.findIndex((radio) => radio.checked)
            const initial = checkedIndex()
            expect(initial).toBeGreaterThanOrEqual(0)

            const other = radios.findIndex((_, index) => index !== initial)
            const target = radios[other]
            if (target === undefined) {
                throw new Error("Deveria haver outra opção")
            }
            fireEvent.click(target)
            expect(checkedIndex()).toBe(other)

            fireEvent.click(target)
            expect(checkedIndex()).toBe(other)
        })

        it("com nenhuma permitida começa sem marcada, marca e desmarca ao acionar a mesma opção", async () => {
            await hydrateSample("radio-chip-group-optional")
            const radios = screen.getAllByRole<HTMLInputElement>("radio")
            expect(radios.every((radio) => !radio.checked)).toBe(true)

            const [first] = radios
            if (first === undefined) {
                throw new Error("Deveria haver uma opção")
            }
            fireEvent.click(first)
            expect(first.checked).toBe(true)

            fireEvent.click(first)
            expect(first.checked).toBe(false)
        })
    })

    describe("aviso de falha", () => {
        it("acionar tentar de novo mostra o efeito na própria amostra, a cada tentativa", async () => {
            await hydrateSample("load-error")
            const status = screen.getByRole("status")
            expect(status.textContent).toBe("Tentativas: 0")

            fireEvent.click(screen.getByRole("button"))
            expect(status.textContent).toBe("Tentativas: 1")

            fireEvent.click(screen.getByRole("button"))
            expect(status.textContent).toBe("Tentativas: 2")
        })

        it("tem uma amostra com descrição e outra sem", async () => {
            await hydrateSample("load-error")
            expect(document.querySelector(".uk-load-error__description")).not.toBeNull()

            document.body.innerHTML = ""
            await hydrateSample("load-error-without-description")
            expect(document.querySelector(".uk-load-error__description")).toBeNull()
        })
    })

    describe("esqueleto de chips", () => {
        it("mostra o número padrão numa amostra e outro número na outra", async () => {
            await hydrateSample("chips-skeleton")
            const defaultCount = document.querySelectorAll(".uk-chips-skeleton > .uk-skeleton").length

            document.body.innerHTML = ""
            await hydrateSample("chips-skeleton-custom-count")
            const customCount = document.querySelectorAll(".uk-chips-skeleton > .uk-skeleton").length

            expect(defaultCount).toBe(3)
            expect(customCount).not.toBe(defaultCount)
            expect(customCount).toBeGreaterThan(0)
        })
    })

    describe("campo de busca", () => {
        it("começa vazio, sem botão de limpar, e o botão aparece ao digitar", async () => {
            await hydrateSample("search-input-empty")
            const field = screen.getByRole("searchbox")
            expect(screen.queryByRole("button")).toBeNull()

            fireEvent.change(field, { target: { value: "react" } })

            expect(field).toHaveProperty("value", "react")
            expect(screen.getByRole("button")).toBeTruthy()
        })

        it("a amostra do campo de busca limpa o texto e devolve o foco", async () => {
            await hydrateSample("search-input-filled")
            const field = screen.getByRole("searchbox")
            expect(field).toHaveProperty("value", expect.stringMatching(/\S/))

            fireEvent.click(within(document.body).getByRole("button"))

            expect(field).toHaveProperty("value", "")
            expect(document.activeElement).toBe(field)
            expect(screen.queryByRole("button")).toBeNull()
        })
    })
})
