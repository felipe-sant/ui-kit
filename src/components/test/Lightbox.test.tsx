import type { ComponentProps } from "react"
import { assert, afterEach, beforeEach, describe, it, expect, expectTypeOf, vi } from "vitest"
import { act } from "react"
import { hydrateRoot } from "react-dom/client"
import { renderToString } from "react-dom/server"
import { fireEvent, render, screen } from "@testing-library/react"
import Modal from "../Modal.tsx"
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
        const requiredProps: (keyof LightboxProps)[] = [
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
        ]
        for (const missing of requiredProps) {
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

function pressKey(key: string): void {
    fireEvent.keyDown(document.activeElement ?? document.body, { key })
}

describe("Lightbox: anterior, próxima, setas, contador e aviso da troca", () => {
    it("com várias imagens, mostra os botões com os rótulos passados e o contador", () => {
        renderLightbox({ index: 1 })

        expect(screen.getByRole("button", { name: "Imagem anterior" })).toBeTruthy()
        expect(screen.getByRole("button", { name: "Próxima imagem" })).toBeTruthy()
        expect(document.querySelector(".uk-lightbox__counter")?.textContent).toBe("2 de 3")
    })

    it("o contador usa o texto devolvido por counterLabel com a posição a partir de 1 e o total", () => {
        const counterLabel = vi.fn((position: number, total: number) => `${position}/${total}`)
        renderLightbox({ index: 2, counterLabel })

        expect(document.querySelector(".uk-lightbox__counter")?.textContent).toBe("3/3")
        expect(counterLabel).toHaveBeenCalledWith(3, 3)
    })

    it("próxima pede a imagem seguinte por clique", () => {
        const { props } = renderLightbox({ index: 0 })

        fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }))

        expect(props.onIndexChange).toHaveBeenCalledExactlyOnceWith(1)
    })

    it("anterior pede a imagem anterior por clique", () => {
        const { props } = renderLightbox({ index: 2 })

        fireEvent.click(screen.getByRole("button", { name: "Imagem anterior" }))

        expect(props.onIndexChange).toHaveBeenCalledExactlyOnceWith(1)
    })

    it("a seta para a direita pede a próxima imagem", () => {
        const { props } = renderLightbox({ index: 1 })

        pressKey("ArrowRight")

        expect(props.onIndexChange).toHaveBeenCalledExactlyOnceWith(2)
    })

    it("a seta para a esquerda pede a imagem anterior", () => {
        const { props } = renderLightbox({ index: 1 })

        pressKey("ArrowLeft")

        expect(props.onIndexChange).toHaveBeenCalledExactlyOnceWith(0)
    })

    it("na última imagem, próxima e seta para a direita voltam à primeira", () => {
        const { props } = renderLightbox({ index: 2 })

        fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }))
        pressKey("ArrowRight")

        expect(props.onIndexChange).toHaveBeenCalledTimes(2)
        expect(props.onIndexChange).toHaveBeenNthCalledWith(1, 0)
        expect(props.onIndexChange).toHaveBeenNthCalledWith(2, 0)
    })

    it("na primeira imagem, anterior e seta para a esquerda vão à última", () => {
        const { props } = renderLightbox({ index: 0 })

        fireEvent.click(screen.getByRole("button", { name: "Imagem anterior" }))
        pressKey("ArrowLeft")

        expect(props.onIndexChange).toHaveBeenCalledTimes(2)
        expect(props.onIndexChange).toHaveBeenNthCalledWith(1, 2)
        expect(props.onIndexChange).toHaveBeenNthCalledWith(2, 2)
    })

    it("com duas imagens, a navegação circular alterna entre elas", () => {
        const two = images.slice(0, 2)
        const { props } = renderLightbox({ images: two, index: 1 })

        pressKey("ArrowRight")
        fireEvent.click(screen.getByRole("button", { name: "Imagem anterior" }))

        expect(props.onIndexChange).toHaveBeenNthCalledWith(1, 0)
        expect(props.onIndexChange).toHaveBeenNthCalledWith(2, 0)
    })

    it.each([0, 1, 2])("com várias imagens, anterior e próxima nunca ficam indisponíveis na posição %i", (index) => {
        renderLightbox({ index })

        for (const name of ["Imagem anterior", "Próxima imagem"]) {
            const button = screen.getByRole("button", { name })

            expect(button.hasAttribute("disabled")).toBe(false)
            expect(button.getAttribute("aria-disabled")).toBeNull()
        }
    })

    it("com número fora da lista, a navegação parte da imagem mostrada", () => {
        const { props } = renderLightbox({ index: 9 })

        pressKey("ArrowRight")

        expect(props.onIndexChange).toHaveBeenCalledExactlyOnceWith(0)
    })

    it("com uma imagem só, não mostra anterior, próxima nem contador", () => {
        renderLightbox({ images: images.slice(0, 1) })

        expect(screen.queryByRole("button", { name: "Imagem anterior" })).toBeNull()
        expect(screen.queryByRole("button", { name: "Próxima imagem" })).toBeNull()
        expect(document.querySelector(".uk-lightbox__counter")).toBeNull()
        expect(screen.getAllByRole("button")).toHaveLength(1)
    })

    it("com uma imagem só, as setas não fazem nada", () => {
        const { props } = renderLightbox({ images: images.slice(0, 1) })

        pressKey("ArrowRight")
        pressKey("ArrowLeft")

        expect(props.onIndexChange).not.toHaveBeenCalled()
    })

    it("fechada, as setas não fazem nada", () => {
        const { props } = renderLightbox({ open: false })

        pressKey("ArrowRight")
        pressKey("ArrowLeft")

        expect(props.onIndexChange).not.toHaveBeenCalled()
    })

    it("depois de fechar ou sair da tela, as setas deixam de ser ouvidas", () => {
        const { props, unmount } = renderLightbox()

        unmount()
        pressKey("ArrowRight")

        expect(props.onIndexChange).not.toHaveBeenCalled()
    })

    it("outras teclas não pedem troca de imagem", () => {
        const { props } = renderLightbox()

        pressKey("ArrowUp")
        pressKey("a")

        expect(props.onIndexChange).not.toHaveBeenCalled()
    })

    it("a região de aviso educado traz o contador e a legenda da imagem atual", () => {
        renderLightbox({ index: 0 })
        const region = document.querySelector("[aria-live]")
        assert.isNotNull(region)

        expect(region.getAttribute("aria-live")).toBe("polite")
        expect(region.textContent).toBe("1 de 3 Legenda um")
    })

    it("sem legenda, a região de aviso traz só o contador", () => {
        renderLightbox({ index: 1 })

        expect(document.querySelector("[aria-live]")?.textContent).toBe("2 de 3")
    })

    it("ao trocar de imagem, a mesma região passa a trazer o contador e a legenda da nova", () => {
        const props = createProps({ index: 0 })
        const { rerender } = render(<Lightbox {...props} />)
        const region = document.querySelector("[aria-live]")
        assert.isNotNull(region)

        rerender(<Lightbox {...props} index={2} />)

        expect(document.querySelector("[aria-live]")).toBe(region)
        expect(region.textContent).toBe("3 de 3 Legenda três")
    })

    it("não tem violação de acessibilidade na primeira, numa do meio e na última imagem", async () => {
        for (const index of [0, 1, 2]) {
            const { unmount } = renderLightbox({ index })

            expect(await runAxe(getOverlay())).toEqual([])
            unmount()
        }
    })
})

function renderWithOpener(open = true) {
    const props = createProps({ open })
    const tree = (isOpen: boolean) => (
        <>
            <button type="button">Abrir</button>
            <Lightbox {...props} open={isOpen} />
        </>
    )
    const view = render(tree(false))
    const opener = screen.getByRole("button", { name: "Abrir" })
    opener.focus()
    if (open) {
        view.rerender(tree(true))
    }
    return { props, opener, tree, ...view }
}

describe("Lightbox: comportamento de camada", () => {
    const lockClass = "uk-scroll-locked"

    it("ao abrir, o foco vai para o primeiro elemento focável, o botão de fechar", () => {
        renderWithOpener()

        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar galeria" }))
    })

    it("Tab alcança anterior e próxima e, no último controle, volta ao primeiro", () => {
        renderWithOpener()
        const next = screen.getByRole("button", { name: "Próxima imagem" })
        next.focus()

        pressKey("Tab")

        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar galeria" }))
    })

    it("Shift+Tab no primeiro controle leva ao último", () => {
        renderWithOpener()
        screen.getByRole("button", { name: "Fechar galeria" }).focus()

        fireEvent.keyDown(document.activeElement ?? document.body, { key: "Tab", shiftKey: true })

        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Próxima imagem" }))
    })

    it("Esc com a ampliação aberta pede o fechamento uma vez", () => {
        const { props } = renderWithOpener()

        pressKey("Escape")

        expect(props.onClose).toHaveBeenCalledTimes(1)
    })

    it("Esc com a ampliação fechada não pede o fechamento", () => {
        const { props } = renderWithOpener(false)

        pressKey("Escape")

        expect(props.onClose).not.toHaveBeenCalled()
    })

    it("clicar no fundo pede o fechamento", () => {
        const { props } = renderWithOpener()

        fireEvent.click(getOverlay())

        expect(props.onClose).toHaveBeenCalledTimes(1)
    })

    it("clicar no espaço livre da área da ampliação, fora da imagem e dos controles, pede o fechamento", () => {
        const { props } = renderWithOpener()

        fireEvent.click(screen.getByRole("dialog"))

        expect(props.onClose).toHaveBeenCalledTimes(1)
    })

    it("clicar na imagem, na legenda ou nos controles de navegação não pede o fechamento", () => {
        const { props } = renderWithOpener()

        fireEvent.click(screen.getByRole("img", { name: "Primeira vista" }))
        fireEvent.click(screen.getByText("Legenda um"))
        fireEvent.click(screen.getByRole("button", { name: "Próxima imagem" }))
        fireEvent.click(screen.getByRole("button", { name: "Imagem anterior" }))

        expect(props.onClose).not.toHaveBeenCalled()
    })

    it("apertar o botão do mouse na imagem e soltar no fundo não pede o fechamento", () => {
        const { props } = renderWithOpener()

        fireEvent.mouseDown(screen.getByRole("img", { name: "Primeira vista" }))
        fireEvent.click(getOverlay())

        expect(props.onClose).not.toHaveBeenCalled()
    })

    it("depois de um clique que começou na imagem, um clique seguinte no fundo pede o fechamento", () => {
        const { props } = renderWithOpener()

        fireEvent.mouseDown(screen.getByRole("img", { name: "Primeira vista" }))
        fireEvent.click(screen.getByRole("img", { name: "Primeira vista" }))
        fireEvent.click(getOverlay())

        expect(props.onClose).toHaveBeenCalledTimes(1)
    })

    it("aberta, trava a rolagem e deixa o resto da página inerte; ao fechar, tudo volta e o foco retorna", () => {
        const { opener, tree, rerender } = renderWithOpener()
        const outside = opener.parentElement
        assert.isNotNull(outside)

        expect(document.body.classList.contains(lockClass)).toBe(true)
        expect(outside.hasAttribute("inert")).toBe(true)
        expect(getOverlay().hasAttribute("inert")).toBe(false)

        rerender(tree(false))

        expect(document.body.classList.contains(lockClass)).toBe(false)
        expect(outside.hasAttribute("inert")).toBe(false)
        expect(document.activeElement).toBe(opener)
    })

    it("ao sair da tela sem fechar, a trava, o inerte e o Esc saem", () => {
        const { props, unmount } = renderWithOpener()

        unmount()
        pressKey("Escape")

        expect(document.body.classList.contains(lockClass)).toBe(false)
        expect(document.querySelector("[inert]")).toBeNull()
        expect(props.onClose).not.toHaveBeenCalled()
    })

    it("aberta sobre um diálogo, o Esc fecha só a ampliação", () => {
        const onCloseModal = vi.fn()
        const props = createProps()
        render(
            <>
                <Modal open onClose={onCloseModal} title="Diálogo" closeLabel="Fechar diálogo">
                    <p>Texto</p>
                </Modal>
                <Lightbox {...props} />
            </>
        )

        pressKey("Escape")

        expect(props.onClose).toHaveBeenCalledTimes(1)
        expect(onCloseModal).not.toHaveBeenCalled()
    })

    it("com um diálogo aberto por cima, as setas não trocam a imagem da ampliação de trás", () => {
        const props = createProps()
        render(
            <>
                <Lightbox {...props} />
                <Modal open onClose={vi.fn()} title="Diálogo" closeLabel="Fechar diálogo">
                    <p>Texto</p>
                </Modal>
            </>
        )

        pressKey("ArrowRight")
        pressKey("ArrowLeft")

        expect(props.onIndexChange).not.toHaveBeenCalled()
    })

    it("marcada como aberta desde o servidor, aparece aberta depois que a página carrega, com foco e trava", async () => {
        const element = <Lightbox {...createProps()} />
        const container = document.createElement("div")
        document.body.appendChild(container)
        container.innerHTML = renderToString(element)
        expect(container.querySelector("[role=dialog]")).toBeNull()

        await act(async () => {
            hydrateRoot(container, element)
        })

        expect(screen.getByRole("dialog", { name: "Galeria ampliada" })).toBeTruthy()
        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar galeria" }))
        expect(document.body.classList.contains(lockClass)).toBe(true)
    })
})

describe("Lightbox: proporção opcional da imagem", () => {
    beforeEach(() => {
        document.body.replaceChildren()
        document.body.className = ""
    })

    it("aceita a proporção opcional como número e recusa texto pela checagem de tipos", () => {
        type Image = LightboxProps["images"][number]

        expectTypeOf<{ src: string; alt: string; aspectRatio: number }>().toExtend<Image>()
        expectTypeOf<{ src: string; alt: string; caption: string; aspectRatio: number }>().toExtend<Image>()
        expectTypeOf<{ src: string; alt: string }>().toExtend<Image>()
        expectTypeOf<{ src: string; alt: string; aspectRatio: string }>().not.toExtend<Image>()
    })

    it("sem proporção em nenhuma imagem, mantém a estrutura de hoje, sem moldura nem legendas empilhadas", () => {
        renderLightbox()
        const overlay = getOverlay()

        expect(overlay.querySelector("[style*='--uk-lightbox-ratio']")).toBeNull()
        expect(overlay.querySelectorAll(".uk-lightbox__caption").length).toBe(1)
        expect(overlay.querySelectorAll(".uk-lightbox__frame").length).toBe(0)
        expect(overlay.querySelector(".uk-lightbox__figure")?.getAttribute("tabindex")).toBeNull()
        expect(overlay.querySelector(".uk-lightbox__image")?.parentElement?.className).toBe("uk-lightbox__figure")
    })
})

const wideRatio = 16 / 9
const tallRatio = 3 / 4

const ratioImages = [
    { src: "/larga.jpg", alt: "Imagem larga", caption: "Curta", aspectRatio: wideRatio },
    { src: "/em-pe.jpg", alt: "Imagem em pé", caption: "Outra", aspectRatio: tallRatio },
    { src: "/sem-proporcao.jpg", alt: "Imagem sem proporção" }
]

function getFigure(): HTMLElement {
    const figure = getOverlay().querySelector<HTMLElement>(".uk-lightbox__figure")
    assert.isNotNull(figure)
    return figure
}

function readRatio(): number {
    return Number(getFigure().style.getPropertyValue("--uk-lightbox-ratio"))
}

type ObserverRecord = { callback: () => void; observed: Element[]; disconnected: boolean }

const observers: ObserverRecord[] = []

class ResizeObserverDouble {
    private readonly record: ObserverRecord

    constructor(callback: () => void) {
        this.record = { callback, observed: [], disconnected: false }
        observers.push(this.record)
    }

    observe(target: Element): void {
        this.record.observed.push(target)
    }

    unobserve(): void {}

    disconnect(): void {
        this.record.disconnected = true
    }
}

function simulateMeasures(element: HTMLElement, scrollHeight: number, clientHeight: number): void {
    Object.defineProperty(element, "scrollHeight", { configurable: true, value: scrollHeight })
    Object.defineProperty(element, "clientHeight", { configurable: true, value: clientHeight })
}

function notifyResizeOf(target: Element): void {
    act(() => {
        observers
            .filter((record) => !record.disconnected && record.observed.includes(target))
            .forEach((record) => record.callback())
    })
}

function notifyResize(): void {
    act(() => {
        observers.filter((record) => !record.disconnected).forEach((record) => record.callback())
    })
}

describe("Lightbox: reserva do espaço da imagem", () => {
    beforeEach(() => {
        document.body.replaceChildren()
        document.body.className = ""
        observers.length = 0
        vi.stubGlobal("ResizeObserver", ResizeObserverDouble)
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it("com proporção, a moldura da imagem já existe antes de a imagem carregar, com a maior proporção do conjunto", () => {
        renderLightbox({ images: ratioImages })

        const frame = getOverlay().querySelector(".uk-lightbox__frame")

        assert.isNotNull(frame)
        expect(frame.querySelector("img")?.getAttribute("alt")).toBe("Imagem larga")
        expect(readRatio()).toBe(wideRatio)
    })

    it("conjunto misto: a imagem sem proporção aparece dentro da mesma moldura, com a mesma variável", () => {
        renderLightbox({ images: ratioImages, index: 2 })

        const frame = getOverlay().querySelector(".uk-lightbox__frame")

        expect(frame?.querySelector("img")?.getAttribute("alt")).toBe("Imagem sem proporção")
        expect(readRatio()).toBe(wideRatio)
    })

    it("a variável de proporção é a mesma na primeira, numa do meio e na última imagem", () => {
        const readAt = (index: number): number => {
            const { unmount } = renderLightbox({ images: ratioImages, index })
            const ratio = readRatio()
            unmount()
            return ratio
        }

        expect([readAt(0), readAt(1), readAt(2)]).toEqual([wideRatio, wideRatio, wideRatio])
    })

    it("proporção inválida conta como não informada e só a válida define a moldura", () => {
        renderLightbox({
            images: [
                { src: "/a.jpg", alt: "A", aspectRatio: 0 },
                { src: "/b.jpg", alt: "B", aspectRatio: -2 },
                { src: "/c.jpg", alt: "C", aspectRatio: Number.NaN },
                { src: "/d.jpg", alt: "D", aspectRatio: Number.POSITIVE_INFINITY },
                { src: "/e.jpg", alt: "E", aspectRatio: tallRatio }
            ]
        })

        expect(readRatio()).toBe(tallRatio)
    })

    it("com todas as proporções inválidas, mantém a estrutura de hoje, sem moldura", () => {
        renderLightbox({
            images: [
                { src: "/a.jpg", alt: "A", aspectRatio: 0 },
                { src: "/b.jpg", alt: "B", aspectRatio: -1 }
            ]
        })

        expect(getOverlay().querySelector(".uk-lightbox__frame")).toBeNull()
        expect(getFigure().style.getPropertyValue("--uk-lightbox-ratio")).toBe("")
    })

    it("depois de um evento de falha, a moldura continua e a imagem continua encontrada pelo texto alternativo", () => {
        renderLightbox({ images: ratioImages })

        fireEvent.error(screen.getByRole("img", { name: "Imagem larga" }))

        expect(getOverlay().querySelector(".uk-lightbox__frame")).not.toBeNull()
        expect(screen.getByRole("img", { name: "Imagem larga" })).toBeTruthy()
        expect(getOverlay().querySelectorAll("img").length).toBe(1)
    })

    it("o botão de fechar, as setas e o contador ficam fora da figura", () => {
        renderLightbox({ images: ratioImages })
        const figure = getFigure()

        expect(figure.contains(screen.getByRole("button", { name: "Fechar galeria" }))).toBe(false)
        expect(figure.contains(screen.getByRole("button", { name: "Imagem anterior" }))).toBe(false)
        expect(figure.contains(screen.getByRole("button", { name: "Próxima imagem" }))).toBe(false)
        expect(figure.contains(getOverlay().querySelector(".uk-lightbox__counter"))).toBe(false)
    })

    it("sem transbordo, a figura não recebe foco", () => {
        renderLightbox({ images: ratioImages })

        expect(getFigure().getAttribute("tabindex")).toBeNull()
    })

    it("com transbordo nas medidas, a figura passa a ser alcançada pelo Tab, sem nome nem texto novo", () => {
        renderLightbox({ images: ratioImages })
        simulateMeasures(getFigure(), 600, 300)

        notifyResize()

        expect(getFigure().getAttribute("tabindex")).toBe("0")
        expect(getFigure().getAttribute("aria-label")).toBeNull()
        expect(getFigure().getAttribute("aria-labelledby")).toBeNull()
    })

    it("quando o transbordo some depois de mudar o tamanho, a figura volta a não receber foco", () => {
        renderLightbox({ images: ratioImages })
        simulateMeasures(getFigure(), 600, 300)
        notifyResize()
        expect(getFigure().getAttribute("tabindex")).toBe("0")

        simulateMeasures(getFigure(), 300, 300)
        notifyResize()

        expect(getFigure().getAttribute("tabindex")).toBeNull()
    })

    it("o transbordo é medido de novo quando a imagem troca", () => {
        const { rerender, props } = renderLightbox({ images: ratioImages })
        simulateMeasures(getFigure(), 600, 300)
        notifyResize()

        rerender(<Lightbox {...props} index={1} />)
        simulateMeasures(getFigure(), 300, 300)
        notifyResize()

        expect(getFigure().getAttribute("tabindex")).toBeNull()
    })

    it("a mudança de tamanho de um filho da figura também refaz a medida do transbordo", () => {
        renderLightbox({ images: ratioImages })
        const child = getFigure().firstElementChild
        assert.isNotNull(child)
        simulateMeasures(getFigure(), 600, 300)

        notifyResizeOf(child)

        expect(getFigure().getAttribute("tabindex")).toBe("0")
    })

    it("ao fechar a ampliação, o observador de tamanho é desfeito", () => {
        const { unmount } = renderLightbox({ images: ratioImages })
        expect(observers.length).toBeGreaterThan(0)

        unmount()

        expect(observers.every((record) => record.disconnected)).toBe(true)
    })

    it("sem proporção, não observa o tamanho e a figura não recebe foco", () => {
        renderLightbox()

        expect(observers.length).toBe(0)
        expect(getFigure().getAttribute("tabindex")).toBeNull()
    })

    it("com a figura focável, o Tab chega nela entre os controles", () => {
        renderLightbox({ images: ratioImages })
        simulateMeasures(getFigure(), 600, 300)
        notifyResize()
        const focusable = Array.from(getOverlay().querySelectorAll<HTMLElement>("button, [tabindex='0']"))

        expect(focusable.includes(getFigure())).toBe(true)
        expect(focusable.filter((element) => element !== getFigure()).every((element) => element.tagName === "BUTTON")).toBe(true)
    })

    it.each([0, 1, 2])("não tem violação de acessibilidade com a reserva ligada na imagem %i", async (index) => {
        renderLightbox({ images: ratioImages, index })

        expect(await runAxe(getOverlay())).toEqual([])
    })

    it("não tem violação de acessibilidade com a figura focável", async () => {
        renderLightbox({ images: ratioImages })
        simulateMeasures(getFigure(), 600, 300)
        notifyResize()

        expect(await runAxe(getOverlay())).toEqual([])
    })
})

const longCaption = "Uma legenda bem mais longa que as outras, com uma palavra comprida como Pneumoultramicroscopicossilicovulcanoconiose no meio"

const captionImages = [
    { src: "/a.jpg", alt: "Primeira", caption: "Curta", aspectRatio: wideRatio },
    { src: "/b.jpg", alt: "Segunda", aspectRatio: wideRatio },
    { src: "/c.jpg", alt: "Terceira", caption: longCaption, aspectRatio: wideRatio }
]

function getCaptions(): HTMLElement[] {
    return Array.from(getOverlay().querySelectorAll<HTMLElement>(".uk-lightbox__caption"))
}

function visibleCaptions(): HTMLElement[] {
    return getCaptions().filter((caption) => !caption.classList.contains("uk-lightbox__caption--hidden"))
}

describe("Lightbox: reserva do espaço da legenda", () => {
    beforeEach(() => {
        document.body.replaceChildren()
        document.body.className = ""
        observers.length = 0
        vi.stubGlobal("ResizeObserver", ResizeObserverDouble)
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it("com proporção, todas as legendas ocupam a mesma área e só a da imagem atual é lida", () => {
        renderLightbox({ images: captionImages, index: 2 })

        expect(getCaptions().map((caption) => caption.textContent)).toEqual(["Curta", longCaption])
        expect(visibleCaptions().map((caption) => caption.textContent)).toEqual([longCaption])
        expect(screen.getByText(longCaption).getAttribute("aria-hidden")).toBeNull()
    })

    it("há um único figcaption, último filho da figura, com todas as legendas", () => {
        renderLightbox({ images: captionImages })
        const figure = getFigure()

        expect(figure.querySelectorAll("figcaption").length).toBe(1)
        expect(figure.lastElementChild?.tagName).toBe("FIGCAPTION")
        expect(figure.lastElementChild?.querySelectorAll(".uk-lightbox__caption").length).toBe(2)
    })

    it("as legendas que não são a atual ficam invisíveis e fora da leitura", () => {
        renderLightbox({ images: captionImages, index: 0 })

        const hidden = getCaptions().filter((caption) => caption.classList.contains("uk-lightbox__caption--hidden"))

        expect(hidden.map((caption) => caption.textContent)).toEqual([longCaption])
        expect(hidden.every((caption) => caption.getAttribute("aria-hidden") === "true")).toBe(true)
    })

    it("nenhum elemento alcançável pelo Tab dentro das legendas escondidas", () => {
        renderLightbox({ images: captionImages })
        const figcaption = getFigure().querySelector("figcaption")

        assert.isNotNull(figcaption)
        expect(figcaption.querySelectorAll("a[href], button, input, select, textarea, [tabindex]").length).toBe(0)
    })

    it("os únicos elementos alcançáveis pelo Tab na ampliação são os botões, sem parar em nenhuma legenda", () => {
        renderLightbox({ images: captionImages })

        const tabbables = Array.from(getOverlay().querySelectorAll("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])"))

        expect(tabbables.map((element) => element.getAttribute("aria-label"))).toEqual([
            "Fechar galeria",
            "Imagem anterior",
            "Próxima imagem"
        ])
    })

    it("o aviso ao leitor de tela traz só o contador e a legenda atual", () => {
        renderLightbox({ images: captionImages, index: 2 })

        const announcement = getOverlay().querySelector("[aria-live]")

        expect(announcement?.textContent).toBe(`3 de 3 ${longCaption}`)
    })

    it("imagem atual sem legenda num conjunto com legendas: espaço presente e nenhuma legenda visível", () => {
        renderLightbox({ images: captionImages, index: 1 })

        expect(getFigure().querySelector("figcaption")).not.toBeNull()
        expect(visibleCaptions()).toEqual([])
        expect(getFigure().querySelector("figcaption")?.textContent).toBe(`Curta${longCaption}`)
    })

    it("conjunto sem nenhuma legenda: nenhum figcaption", () => {
        renderLightbox({
            images: [
                { src: "/a.jpg", alt: "A", aspectRatio: wideRatio },
                { src: "/b.jpg", alt: "B", aspectRatio: tallRatio }
            ]
        })

        expect(getFigure().querySelector("figcaption")).toBeNull()
    })

    it("legenda longa com palavra comprida é mantida inteira no texto", () => {
        renderLightbox({ images: captionImages, index: 2 })

        expect(screen.getByText(longCaption).textContent).toBe(longCaption)
    })

    it.each([0, 1, 2])("não tem violação de acessibilidade com as legendas reservadas na imagem %i", async (index) => {
        renderLightbox({ images: captionImages, index })

        expect(await runAxe(getOverlay())).toEqual([])
    })
})
