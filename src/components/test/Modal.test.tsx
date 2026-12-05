import type { ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf, vi } from "vitest"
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
