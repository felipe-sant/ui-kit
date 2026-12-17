import type { ComponentProps } from "react"
import { assert, beforeEach, describe, it, expect, expectTypeOf, vi } from "vitest"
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
