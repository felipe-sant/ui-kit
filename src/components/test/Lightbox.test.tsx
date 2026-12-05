import type { ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import Lightbox from "../Lightbox.tsx"
import runAxe from "../../testing/runAxe.ts"

type LightboxProps = ComponentProps<typeof Lightbox>

const images = [
    { src: "/um.jpg", alt: "Primeira vista", caption: "Legenda um" },
    { src: "/dois.jpg", alt: "Segunda vista" },
    { src: "/tres.jpg", alt: "Terceira vista", caption: "Legenda três" }
]

function createProps(overrides: Partial<LightboxProps> = {}): LightboxProps {
    return {
        open: true,
        onClose: vi.fn(),
        images,
        index: 0,
        onIndexChange: vi.fn(),
        label: "Galeria ampliada",
        closeLabel: "Fechar galeria",
        previousLabel: "Imagem anterior",
        nextLabel: "Próxima imagem",
        counterLabel: (position, total) => `${position} de ${total}`,
        ...overrides
    }
}

function renderLightbox(overrides: Partial<LightboxProps> = {}) {
    const props = createProps(overrides)
    return { props, ...render(<Lightbox {...props} />) }
}

function getOverlay(): Element {
    const overlay = screen.getByRole("dialog").closest(".uk-lightbox")
    assert.isNotNull(overlay)
    return overlay
}

describe("Lightbox: estrutura, imagem atual e fechar", () => {
    it("aberta, mostra a imagem atual com o texto alternativo dela", () => {
        renderLightbox()

        const image = screen.getByRole("img", { name: "Primeira vista" })

        expect(image.getAttribute("src")).toBe("/um.jpg")
    })

    it("aberta, é anunciada como diálogo com o nome passado", () => {
        renderLightbox()

        const dialog = screen.getByRole("dialog", { name: "Galeria ampliada" })

        expect(dialog.getAttribute("aria-modal")).toBe("true")
    })

    it("mostra a imagem pedida pelo número", () => {
        renderLightbox({ index: 1 })

        expect(screen.getByRole("img", { name: "Segunda vista" }).getAttribute("src")).toBe("/dois.jpg")
        expect(screen.queryByRole("img", { name: "Primeira vista" })).toBeNull()
    })

    it("mostra a legenda da imagem atual", () => {
        renderLightbox({ index: 2 })

        expect(screen.getByText("Legenda três")).toBeTruthy()
        expect(screen.queryByText("Legenda um")).toBeNull()
    })

    it("sem legenda, não mostra nada no lugar", () => {
        renderLightbox({ index: 1 })

        expect(document.querySelector(".uk-lightbox__caption")).toBeNull()
        expect(document.querySelector("figcaption")).toBeNull()
    })

    it("texto alternativo vazio trata a imagem como decorativa, sem erro", () => {
        renderLightbox({ images: [{ src: "/decorativa.jpg", alt: "" }] })

        const image = document.querySelector("img")
        assert.isNotNull(image)

        expect(image.getAttribute("alt")).toBe("")
        expect(screen.queryByRole("img")).toBeNull()
    })

    it("fechada, não desenha nada na página", () => {
        renderLightbox({ open: false })

        expect(screen.queryByRole("dialog")).toBeNull()
        expect(document.body.querySelector(".uk-lightbox")).toBeNull()
    })

    it("com a lista vazia, não desenha nada, como fechada", () => {
        renderLightbox({ images: [] })

        expect(screen.queryByRole("dialog")).toBeNull()
        expect(document.body.querySelector(".uk-lightbox")).toBeNull()
    })

    it("com número depois da última, mostra a última imagem", () => {
        renderLightbox({ index: 7 })

        expect(screen.getByRole("img", { name: "Terceira vista" })).toBeTruthy()
    })

    it("com número antes da primeira, mostra a primeira imagem", () => {
        renderLightbox({ index: -2 })

        expect(screen.getByRole("img", { name: "Primeira vista" })).toBeTruthy()
    })

    it("aparece no fim da página, fora da árvore de quem a usa", () => {
        const { container } = renderLightbox()

        expect(container.querySelector(".uk-lightbox")).toBeNull()
        expect(getOverlay().parentElement).toBe(document.body)
    })

    it("o botão de fechar tem o rótulo passado e chama onClose ao clicar", () => {
        const { props } = renderLightbox()

        fireEvent.click(screen.getByRole("button", { name: "Fechar galeria" }))

        expect(props.onClose).toHaveBeenCalledTimes(1)
    })

    it("não escreve nenhum texto próprio: só aparece o que foi passado", () => {
        renderLightbox({ images: [{ src: "/um.jpg", alt: "Alt" }] })

        expect(getOverlay().textContent).toBe("")
    })

    it("recusa a ampliação sem alguma propriedade obrigatória pela checagem de tipos", () => {
        const complete = createProps()

        expectTypeOf(complete).toExtend<LightboxProps>()
        for (const missing of [
            "open",
            "onClose",
            "images",
            "index",
            "onIndexChange",
            "label",
            "closeLabel",
            "previousLabel",
            "nextLabel",
            "counterLabel"
        ] as const) {
            expectTypeOf<Omit<typeof complete, typeof missing>>().not.toExtend<LightboxProps>()
        }
    })

    it("recusa imagem sem endereço ou sem texto alternativo pela checagem de tipos", () => {
        type Image = LightboxProps["images"][number]

        expectTypeOf<{ src: string; alt: string }>().toExtend<Image>()
        expectTypeOf<{ src: string; alt: string; caption: string }>().toExtend<Image>()
        expectTypeOf<{ src: string }>().not.toExtend<Image>()
        expectTypeOf<{ alt: string }>().not.toExtend<Image>()
    })

    it("não tem violação de acessibilidade aberta", async () => {
        renderLightbox()

        expect(await runAxe(getOverlay())).toEqual([])
    })

    it("com rótulo de fechar vazio, a verificação de acessibilidade acusa botão sem nome", async () => {
        renderLightbox({ closeLabel: "" })

        const violations = await runAxe(getOverlay())

        expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
    })

    it("com nome vazio, a verificação de acessibilidade acusa diálogo sem nome", async () => {
        renderLightbox({ label: "" })

        const violations = await runAxe(getOverlay())

        expect(violations.some((violation) => violation.startsWith("aria-dialog-name"))).toBe(true)
    })
})
