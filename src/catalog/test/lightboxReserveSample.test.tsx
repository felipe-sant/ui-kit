import { renderToString } from "react-dom/server"
import { act, fireEvent, screen, within } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import buildCatalogHtml from "../buildCatalogHtml.ts"
import type ComponentSample from "../ComponentSample.ts"
import componentSamples from "../componentSamples.tsx"
import hydrateComponentSamples from "../hydrateComponentSamples.tsx"

class ResizeObserverDouble {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
}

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

describe("exemplo da ampliação com reserva de espaço no catálogo", () => {
    beforeEach(() => {
        vi.stubGlobal("ResizeObserver", ResizeObserverDouble)
    })

    afterEach(() => {
        vi.unstubAllGlobals()
        document.body.innerHTML = ""
        document.body.className = ""
    })

    it("abre a ampliação com a moldura reservada e a variável de proporção", async () => {
        await hydrateSample("lightbox-reserve")

        fireEvent.click(screen.getByRole("button", { name: "Abrir ampliação com reserva de espaço" }))

        const dialog = screen.getByRole("dialog", { name: "Galeria com reserva de espaço" })
        const figure = dialog.querySelector<HTMLElement>(".uk-lightbox__figure--reserved")
        expect(dialog.querySelector(".uk-lightbox__frame")).not.toBeNull()
        expect(Number(figure?.style.getPropertyValue("--uk-lightbox-ratio"))).toBe(16 / 9)
    })

    it("traz uma imagem larga, uma em pé, uma sem proporção, uma sem legenda e uma que não carrega, sem endereço da rede", async () => {
        await hydrateSample("lightbox-reserve")
        fireEvent.click(screen.getByRole("button", { name: "Abrir ampliação com reserva de espaço" }))
        const dialog = screen.getByRole("dialog", { name: "Galeria com reserva de espaço" })
        const seen: string[] = []

        for (let step = 0; step < 4; step += 1) {
            seen.push(within(dialog).getByRole("img").getAttribute("src") ?? "")
            fireEvent.click(within(dialog).getByRole("button", { name: "Próxima imagem" }))
        }

        expect(seen.every((source) => source.startsWith("data:"))).toBe(true)
        expect(new Set(seen).size).toBe(4)
        expect(dialog.querySelectorAll(".uk-lightbox__caption").length).toBeGreaterThanOrEqual(2)
    })

    it("a imagem que não carrega mantém a moldura e o texto alternativo", async () => {
        await hydrateSample("lightbox-reserve")
        fireEvent.click(screen.getByRole("button", { name: "Abrir ampliação com reserva de espaço" }))
        const dialog = screen.getByRole("dialog", { name: "Galeria com reserva de espaço" })

        fireEvent.click(within(dialog).getByRole("button", { name: "Imagem anterior" }))
        const broken = within(dialog).getByRole("img", { name: "Imagem que não carrega" })
        fireEvent.error(broken)

        expect(dialog.querySelector(".uk-lightbox__frame")).not.toBeNull()
        expect(within(dialog).getByRole("img", { name: "Imagem que não carrega" })).toBeTruthy()
    })
})
