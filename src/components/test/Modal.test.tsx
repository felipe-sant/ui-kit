import type { ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf, vi } from "vitest"
import { act } from "react"
import { hydrateRoot } from "react-dom/client"
import { renderToString } from "react-dom/server"
import { fireEvent, render, screen } from "@testing-library/react"
import Modal from "../Modal.tsx"
import runAxe from "../../testing/runAxe.ts"

function renderModal(props: Partial<ComponentProps<typeof Modal>> = {}) {
    const onClose = vi.fn()
    const view = render(
        <Modal open onClose={onClose} title="Título do diálogo" closeLabel="Fechar diálogo" {...props}>
            <p>Conteúdo</p>
        </Modal>
    )
    return { onClose, ...view }
}

function getOverlay(): Element {
    const overlay = screen.getByRole("dialog").closest(".uk-modal")
    assert.isNotNull(overlay)
    return overlay
}

describe("Modal", () => {
    it("aberto, aparece como diálogo com o título como nome", () => {
        renderModal()

        const dialog = screen.getByRole("dialog", { name: "Título do diálogo" })

        expect(dialog.getAttribute("aria-modal")).toBe("true")
        expect(screen.getByRole("heading", { name: "Título do diálogo" })).toBeTruthy()
    })

    it("mostra o conteúdo e o rodapé quando passado", () => {
        renderModal({ footer: <button type="button">Confirmar</button> })

        expect(screen.getByText("Conteúdo")).toBeTruthy()
        expect(screen.getByRole("button", { name: "Confirmar" })).toBeTruthy()
    })

    it("sem rodapé, não desenha a área de rodapé", () => {
        renderModal()

        expect(document.querySelector(".uk-modal__footer")).toBeNull()
    })

    it("fechado, não desenha nada na página", () => {
        renderModal({ open: false })

        expect(screen.queryByRole("dialog")).toBeNull()
        expect(document.body.querySelector(".uk-modal")).toBeNull()
    })

    it("aparece no fim da página, fora da árvore de quem o usa", () => {
        const { container } = renderModal()

        expect(container.querySelector(".uk-modal")).toBeNull()
        expect(getOverlay().parentElement).toBe(document.body)
    })

    it("o botão de fechar tem o rótulo passado e chama onClose ao clicar", () => {
        const { onClose } = renderModal()

        fireEvent.click(screen.getByRole("button", { name: "Fechar diálogo" }))

        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it("o botão de fechar chama onClose pelo teclado", () => {
        const { onClose } = renderModal()
        const button = screen.getByRole("button", { name: "Fechar diálogo" })

        button.focus()
        fireEvent.click(button)

        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it("clicar no fundo, fora da caixa, chama onClose", () => {
        const { onClose } = renderModal()

        fireEvent.click(getOverlay())

        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it("clicar dentro da caixa não chama onClose", () => {
        const { onClose } = renderModal()

        fireEvent.click(screen.getByText("Conteúdo"))
        fireEvent.click(screen.getByRole("dialog"))

        expect(onClose).not.toHaveBeenCalled()
    })

    it("apertar o botão do mouse dentro da caixa e soltar fora não chama onClose", () => {
        const { onClose } = renderModal()

        fireEvent.mouseDown(screen.getByText("Conteúdo"))
        fireEvent.click(getOverlay())

        expect(onClose).not.toHaveBeenCalled()
    })

    it("depois de um clique que começou dentro, um clique novo no fundo chama onClose", () => {
        const { onClose } = renderModal()

        fireEvent.mouseDown(screen.getByText("Conteúdo"))
        fireEvent.click(getOverlay())
        fireEvent.mouseDown(getOverlay())
        fireEvent.click(getOverlay())

        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it("não escreve nenhum texto próprio: só aparece o que foi passado", () => {
        renderModal()

        const texts = Array.from(getOverlay().querySelectorAll("*"))
            .map((element) => element.textContent)
            .filter((text) => text !== "")

        expect(getOverlay().textContent).toBe("Título do diálogoConteúdo")
        expect(texts.length).toBeGreaterThan(0)
    })

    it("recusa diálogo sem título, sem rótulo de fechar, sem open ou sem onClose pela checagem de tipos", () => {
        type Props = ComponentProps<typeof Modal>
        const complete = { open: true, onClose: () => {}, title: "T", closeLabel: "F", children: "c" }

        expectTypeOf(complete).toExtend<Props>()
        expectTypeOf<Omit<typeof complete, "title">>().not.toExtend<Props>()
        expectTypeOf<Omit<typeof complete, "closeLabel">>().not.toExtend<Props>()
        expectTypeOf<Omit<typeof complete, "open">>().not.toExtend<Props>()
        expectTypeOf<Omit<typeof complete, "onClose">>().not.toExtend<Props>()
        expectTypeOf<Omit<typeof complete, "children">>().not.toExtend<Props>()
    })

    it("não tem violação de acessibilidade aberto", async () => {
        renderModal({ footer: <button type="button">Confirmar</button> })

        expect(await runAxe(getOverlay())).toEqual([])
    })

    it("com título vazio, a verificação de acessibilidade acusa diálogo sem nome", async () => {
        renderModal({ title: "" })

        const violations = await runAxe(getOverlay())

        expect(violations.some((violation) => violation.startsWith("aria-dialog-name"))).toBe(true)
    })

    it("com rótulo de fechar vazio, a verificação de acessibilidade acusa botão sem nome", async () => {
        renderModal({ closeLabel: "" })

        const violations = await runAxe(getOverlay())

        expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
    })
})

function pressKey(key: string, options: { shiftKey?: boolean } = {}): void {
    const target = document.activeElement ?? document.body
    fireEvent.keyDown(target, { key, ...options })
}

function renderWithOpener(open = true) {
    const onClose = vi.fn()
    const tree = (isOpen: boolean, handleClose = onClose) => (
        <>
            <button type="button">Abrir</button>
            <Modal open={isOpen} onClose={handleClose} title="Título" closeLabel="Fechar">
                <input aria-label="Primeiro" />
                <input aria-label="Segundo" />
            </Modal>
        </>
    )
    const view = render(tree(false))
    const opener = screen.getByRole("button", { name: "Abrir" })
    opener.focus()
    if (open) {
        view.rerender(tree(true))
    }
    return { onClose, opener, tree, ...view }
}

describe("Modal: foco, Esc e resto da página", () => {
    it("ao abrir, o foco vai para o título", () => {
        renderWithOpener()

        expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Título" }))
    })

    it("Tab no último elemento focável leva ao primeiro", () => {
        renderWithOpener()
        screen.getByRole("textbox", { name: "Segundo" }).focus()

        pressKey("Tab")

        expect(document.activeElement).toBe(screen.getByRole("button", { name: "Fechar" }))
    })

    it("Shift+Tab no primeiro elemento focável leva ao último", () => {
        renderWithOpener()
        screen.getByRole("button", { name: "Fechar" }).focus()

        pressKey("Tab", { shiftKey: true })

        expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Segundo" }))
    })

    it("Shift+Tab no título leva ao último elemento focável", () => {
        renderWithOpener()

        pressKey("Tab", { shiftKey: true })

        expect(document.activeElement).toBe(screen.getByRole("textbox", { name: "Segundo" }))
    })

    it("Tab no meio do diálogo não mexe no foco", () => {
        renderWithOpener()
        const first = screen.getByRole("textbox", { name: "Primeiro" })
        first.focus()

        const notPrevented = fireEvent.keyDown(first, { key: "Tab" })

        expect(notPrevented).toBe(true)
        expect(document.activeElement).toBe(first)
    })

    it("só com o botão de fechar, Tab e Shift+Tab mantêm o foco dentro do diálogo", () => {
        render(
            <Modal open onClose={() => {}} title="Título" closeLabel="Fechar">
                <p>Texto</p>
            </Modal>
        )
        const close = screen.getByRole("button", { name: "Fechar" })
        close.focus()

        pressKey("Tab")
        expect(document.activeElement).toBe(close)

        pressKey("Tab", { shiftKey: true })
        expect(document.activeElement).toBe(close)
    })

    it("se o foco estiver fora do diálogo, Tab traz o foco para dentro", () => {
        const { opener } = renderWithOpener()
        opener.focus()

        pressKey("Tab")

        expect(screen.getByRole("dialog").contains(document.activeElement)).toBe(true)
    })

    it("Esc com o diálogo aberto chama onClose uma vez", () => {
        const { onClose } = renderWithOpener()

        pressKey("Escape")

        expect(onClose).toHaveBeenCalledTimes(1)
    })

    it("Esc com o diálogo fechado não chama onClose", () => {
        const { onClose } = renderWithOpener(false)

        pressKey("Escape")

        expect(onClose).not.toHaveBeenCalled()
    })

    it("outras teclas não chamam onClose", () => {
        const { onClose } = renderWithOpener()

        pressKey("Enter")
        pressKey("a")

        expect(onClose).not.toHaveBeenCalled()
    })

    it("Esc parado por um elemento de dentro não fecha o diálogo", () => {
        const onClose = vi.fn()
        render(
            <Modal open onClose={onClose} title="Título" closeLabel="Fechar">
                <input aria-label="Campo" onKeyDown={(event) => event.stopPropagation()} />
            </Modal>
        )
        screen.getByRole("textbox", { name: "Campo" }).focus()

        pressKey("Escape")

        expect(onClose).not.toHaveBeenCalled()
    })

    it("ao fechar, o foco volta ao elemento que o tinha antes de abrir", () => {
        const { opener, tree, rerender } = renderWithOpener()

        rerender(tree(false))

        expect(document.activeElement).toBe(opener)
    })

    it("o foco volta a quem abriu mesmo com um campo com foco automático dentro", () => {
        const onClose = vi.fn()
        const tree = (open: boolean) => (
            <>
                <button type="button">Abrir</button>
                <Modal open={open} onClose={onClose} title="Título" closeLabel="Fechar">
                    <input aria-label="Automático" autoFocus />
                </Modal>
            </>
        )
        const { rerender } = render(tree(false))
        const opener = screen.getByRole("button", { name: "Abrir" })
        opener.focus()

        rerender(tree(true))
        rerender(tree(false))

        expect(document.activeElement).toBe(opener)
    })

    it("se quem abriu já saiu da página, fechar não dá erro", () => {
        const onClose = vi.fn()
        const tree = (showOpener: boolean, open: boolean) => (
            <>
                {showOpener && <button type="button">Abrir</button>}
                <Modal open={open} onClose={onClose} title="Título" closeLabel="Fechar">
                    <p>Texto</p>
                </Modal>
            </>
        )
        const { rerender } = render(tree(true, false))
        screen.getByRole("button", { name: "Abrir" }).focus()
        rerender(tree(true, true))
        rerender(tree(false, true))

        expect(() => rerender(tree(false, false))).not.toThrow()
    })

    it("uma nova renderização de quem usa não leva o foco de volta ao título e usa o onClose novo", () => {
        const first = vi.fn()
        const second = vi.fn()
        const { tree, rerender } = renderWithOpener()
        const input = screen.getByRole("textbox", { name: "Primeiro" })
        input.focus()

        rerender(tree(true, first))
        rerender(tree(true, second))
        pressKey("Escape")

        expect(document.activeElement).toBe(input)
        expect(first).not.toHaveBeenCalled()
        expect(second).toHaveBeenCalledTimes(1)
    })

    it("aberto, os outros filhos do corpo da página ficam inertes; ao fechar, voltam", () => {
        const { tree, rerender } = renderWithOpener()
        const outside = screen.getByRole("button", { name: "Abrir", hidden: true }).parentElement
        assert.isNotNull(outside)

        expect(outside.hasAttribute("inert")).toBe(true)
        expect(getOverlay().hasAttribute("inert")).toBe(false)

        rerender(tree(false))

        expect(outside.hasAttribute("inert")).toBe(false)
    })

    it("ao fechar, quem já era inerte antes continua inerte", () => {
        const alreadyInert = document.createElement("div")
        alreadyInert.setAttribute("inert", "")
        document.body.appendChild(alreadyInert)
        const { tree, rerender } = renderWithOpener()

        rerender(tree(false))

        expect(alreadyInert.hasAttribute("inert")).toBe(true)
        alreadyInert.remove()
    })

    it("ao sair da tela sem fechar, o resto da página volta e o Esc deixa de ser ouvido", () => {
        const { onClose, unmount } = renderWithOpener()
        const outside = document.body.firstElementChild
        assert.isNotNull(outside)

        unmount()
        pressKey("Escape")

        expect(outside.hasAttribute("inert")).toBe(false)
        expect(document.querySelector("[inert]")).toBeNull()
        expect(onClose).not.toHaveBeenCalled()
    })

    it("com dois diálogos abertos, o Esc chama só o de cima e o de baixo fica inerte", () => {
        const lower = vi.fn()
        const upper = vi.fn()
        render(
            <>
                <Modal open onClose={lower} title="Baixo" closeLabel="Fechar baixo">
                    <p>Baixo</p>
                </Modal>
                <Modal open onClose={upper} title="Cima" closeLabel="Fechar cima">
                    <p>Cima</p>
                </Modal>
            </>
        )

        pressKey("Escape")

        expect(upper).toHaveBeenCalledTimes(1)
        expect(lower).not.toHaveBeenCalled()
        const overlays = Array.from(document.querySelectorAll(".uk-modal"))
        expect(overlays.map((overlay) => overlay.hasAttribute("inert"))).toEqual([true, false])
    })

    it("ao fechar o de cima, o foco volta para dentro do de baixo e ele deixa de ser inerte", () => {
        const noop = () => {}
        const tree = (upperOpen: boolean) => (
            <>
                <Modal open onClose={noop} title="Baixo" closeLabel="Fechar baixo">
                    <input aria-label="Campo de baixo" />
                </Modal>
                <Modal open={upperOpen} onClose={noop} title="Cima" closeLabel="Fechar cima">
                    <p>Cima</p>
                </Modal>
            </>
        )
        const { rerender } = render(tree(false))
        const field = screen.getByRole("textbox", { name: "Campo de baixo" })
        field.focus()

        rerender(tree(true))
        rerender(tree(false))

        expect(document.activeElement).toBe(field)
        expect(field.closest(".uk-modal")?.hasAttribute("inert")).toBe(false)
    })
})

describe("Modal: trava de rolagem e abertura depois do carregamento", () => {
    const lockClass = "uk-scroll-locked"

    it("aberto, o corpo da página recebe a classe de trava; fechado, a classe sai", () => {
        const { tree, rerender } = renderWithOpener()

        expect(document.body.classList.contains(lockClass)).toBe(true)

        rerender(tree(false))

        expect(document.body.classList.contains(lockClass)).toBe(false)
    })

    it("fechado desde o início, não trava a rolagem", () => {
        renderWithOpener(false)

        expect(document.body.classList.contains(lockClass)).toBe(false)
    })

    it("se a página já estava travada antes de abrir, continua travada ao fechar", () => {
        document.body.classList.add(lockClass)
        const { tree, rerender } = renderWithOpener()

        rerender(tree(false))

        expect(document.body.classList.contains(lockClass)).toBe(true)
        document.body.classList.remove(lockClass)
    })

    it("com dois diálogos abertos, fechar o de cima mantém a trava e fechar o último a tira", () => {
        const noop = () => {}
        const tree = (upperOpen: boolean, lowerOpen: boolean) => (
            <>
                <Modal open={lowerOpen} onClose={noop} title="Baixo" closeLabel="Fechar baixo">
                    <p>Baixo</p>
                </Modal>
                <Modal open={upperOpen} onClose={noop} title="Cima" closeLabel="Fechar cima">
                    <p>Cima</p>
                </Modal>
            </>
        )
        const { rerender } = render(tree(true, true))

        rerender(tree(false, true))
        expect(document.body.classList.contains(lockClass)).toBe(true)

        rerender(tree(false, false))
        expect(document.body.classList.contains(lockClass)).toBe(false)
    })

    it("ao sair da tela sem fechar, a trava de rolagem sai", () => {
        const { unmount } = renderWithOpener()

        unmount()

        expect(document.body.classList.contains(lockClass)).toBe(false)
    })

    it("marcado como aberto desde o servidor, aparece aberto depois que a página carrega, com foco e trava", async () => {
        const element = (
            <Modal open onClose={() => {}} title="Título" closeLabel="Fechar">
                <p>Conteúdo</p>
            </Modal>
        )
        const container = document.createElement("div")
        document.body.appendChild(container)
        container.innerHTML = renderToString(element)
        expect(container.querySelector("[role=dialog]")).toBeNull()

        await act(async () => {
            hydrateRoot(container, element)
        })

        const dialog = screen.getByRole("dialog", { name: "Título" })
        expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Título" }))
        expect(dialog).toBeTruthy()
        expect(document.body.classList.contains(lockClass)).toBe(true)
    })
})
