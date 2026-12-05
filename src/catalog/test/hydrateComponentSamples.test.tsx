import { useState } from "react"
import { renderToString } from "react-dom/server"
import { act, fireEvent, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import buildCatalogHtml from "../buildCatalogHtml.ts"
import type ComponentSample from "../ComponentSample.ts"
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
})
