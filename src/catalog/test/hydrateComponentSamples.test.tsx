import { useState } from "react"
import { renderToString } from "react-dom/server"
import { act, fireEvent, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import buildCatalogHtml from "../buildCatalogHtml.ts"
import type ComponentSample from "../ComponentSample.ts"
import componentSamples from "../componentSamples.tsx"
import hydrateComponentSamples from "../hydrateComponentSamples.tsx"

const ProbeButton = () => {
    const [clicked, setClicked] = useState(false)
    return (
        <button type="button" onClick={() => setClicked(true)}>
            {clicked ? "Clicado" : "Clique"}
        </button>
    )
}

const probeSample: ComponentSample = {
    name: "sonda",
    title: "Sonda",
    legend: "Amostra de prova",
    render: () => <ProbeButton />
}

const placeGeneratedMarkup = (samples: ComponentSample[]) => {
    const html = buildCatalogHtml(
        {},
        [],
        samples.map(({ name, title, legend, render }) => ({ name, title, legend, markup: renderToString(render()) }))
    )
    const generated = new DOMParser().parseFromString(html, "text/html")
    document.body.innerHTML = generated.querySelector("main")?.innerHTML ?? ""
}

describe("hydrateComponentSamples", () => {
    afterEach(() => {
        document.body.innerHTML = ""
        vi.restoreAllMocks()
    })

    it("ativa a amostra gerada e ela responde ao clique, sem aviso de diferença", async () => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
        placeGeneratedMarkup([probeSample])

        await act(async () => {
            hydrateComponentSamples(document, [probeSample])
        })
        fireEvent.click(screen.getByRole("button", { name: "Clique" }))

        expect(await screen.findByRole("button", { name: "Clicado" })).toBeTruthy()
        expect(consoleError).not.toHaveBeenCalled()
    })

    it("ignora o contêiner de uma amostra que não está na lista", async () => {
        placeGeneratedMarkup([probeSample])

        await act(async () => {
            hydrateComponentSamples(document, [])
        })
        fireEvent.click(screen.getByRole("button", { name: "Clique" }))

        expect(screen.queryByRole("button", { name: "Clicado" })).toBeNull()
    })

    it("não faz nada quando a página não tem amostras", () => {
        expect(() => hydrateComponentSamples(document, [probeSample])).not.toThrow()
    })

    describe("amostras do botão que copia", () => {
        const copySamples = componentSamples.filter(({ name }) => name.startsWith("copy-button"))
        const writeText = vi.fn().mockResolvedValue(undefined)

        const propsOf = (suffix: string) => {
            const sample = copySamples.find(({ name }) => name === `copy-button-${suffix}`)
            expect(sample).toBeDefined()
            return (sample as ComponentSample).render().props as {
                successLabel: string
                failureLabel: string
                children: string
            }
        }

        const hydrateCopySamples = async () => {
            Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
            placeGeneratedMarkup(copySamples)
            await act(async () => {
                hydrateComponentSamples(document, copySamples)
            })
        }

        const clickInside = async (suffix: string) => {
            const container = document.querySelector(`[data-component-sample="copy-button-${suffix}"]`)
            await act(async () => {
                fireEvent.click(container?.querySelector("button") as HTMLButtonElement)
            })
            return container as Element
        }

        afterEach(() => {
            Reflect.deleteProperty(navigator, "clipboard")
            writeText.mockClear()
        })

        it("tem uma amostra de sucesso e uma de falha", () => {
            expect(copySamples.map(({ name }) => name)).toEqual(["copy-button-success", "copy-button-failure"])
        })

        it("a amostra de sucesso copia e mostra o sucesso", async () => {
            await hydrateCopySamples()

            const container = await clickInside("success")

            expect(writeText).toHaveBeenCalledOnce()
            expect(container.querySelector(".uk-copy-button__label:not([aria-hidden])")?.textContent).toBe(
                propsOf("success").successLabel
            )
        })

        it("a amostra de falha mostra a falha e a de sucesso não é afetada", async () => {
            await hydrateCopySamples()

            const failureContainer = await clickInside("failure")
            const successContainer = document.querySelector('[data-component-sample="copy-button-success"]')

            expect(failureContainer.querySelector(".uk-copy-button__label:not([aria-hidden])")?.textContent).toBe(
                propsOf("failure").failureLabel
            )
            expect(writeText).not.toHaveBeenCalled()
            expect(successContainer?.querySelector(".uk-copy-button__label:not([aria-hidden])")?.textContent).toBe(
                propsOf("success").children
            )
        })

        it("devolve a área de transferência do navegador depois da amostra de falha", async () => {
            await hydrateCopySamples()

            await clickInside("failure")
            await clickInside("success")

            expect(writeText).toHaveBeenCalledOnce()
        })
    })
})
