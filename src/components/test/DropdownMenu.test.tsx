import type { ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf, vi } from "vitest"
import { act, fireEvent, render, screen } from "@testing-library/react"
import DropdownMenu from "../DropdownMenu.tsx"
import Modal from "../Modal.tsx"
import runAxe from "../../testing/runAxe.ts"

type DropdownMenuProps = ComponentProps<typeof DropdownMenu>

const items = [
    { id: "editar", label: "Editar" },
    { id: "duplicar", label: "Duplicar" },
    { id: "excluir", label: "Excluir" }
]

function createProps(overrides: Partial<DropdownMenuProps> = {}): DropdownMenuProps {
    return { label: "Ações", items, onSelect: vi.fn(), ...overrides }
}

function renderMenu(overrides: Partial<DropdownMenuProps> = {}) {
    const props = createProps(overrides)
    return { props, ...render(<DropdownMenu {...props} />) }
}

function getTrigger(name = "Ações"): HTMLElement {
    return screen.getByRole("button", { name })
}

describe("DropdownMenu: botão, abrir e fechar e opções", () => {
    it("fechado, o botão informa que está fechado e está ligado à lista", () => {
        renderMenu()
        const trigger = getTrigger()
        const list = document.getElementById(trigger.getAttribute("aria-controls") ?? "")

        expect(trigger.getAttribute("aria-expanded")).toBe("false")
        expect(trigger.getAttribute("aria-haspopup")).toBe("menu")
        assert.isNotNull(list)
        expect(list.getAttribute("role")).toBe("menu")
    })

    it("fechado, as opções não estão visíveis nem ao alcance do teclado", () => {
        renderMenu()

        expect(screen.queryByRole("menu")).toBeNull()
        expect(screen.queryByRole("menuitem")).toBeNull()
        expect(document.querySelector("[role=menu]")?.hasAttribute("hidden")).toBe(true)
    })

    it("acionar o botão abre o menu e informa que está aberto", () => {
        renderMenu()

        fireEvent.click(getTrigger())

        expect(getTrigger().getAttribute("aria-expanded")).toBe("true")
        expect(screen.getByRole("menu", { name: "Ações" })).toBeTruthy()
    })

    it("aberto, anuncia um menu com um item para cada opção, com os textos passados", () => {
        renderMenu()

        fireEvent.click(getTrigger())

        const menuItems = screen.getAllByRole("menuitem")
        expect(menuItems.map((item) => item.textContent)).toEqual(["Editar", "Duplicar", "Excluir"])
    })

    it("as opções não entram na ordem do Tab: o Tab sai do menu", () => {
        renderMenu()

        fireEvent.click(getTrigger())

        for (const item of screen.getAllByRole("menuitem")) {
            expect(item.getAttribute("tabindex")).toBe("-1")
        }
    })

    it("ao abrir, o foco vai para a primeira opção", () => {
        renderMenu()

        fireEvent.click(getTrigger())

        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Editar" }))
    })

    it("acionar o botão de novo, com o menu aberto, fecha o menu", () => {
        renderMenu()

        fireEvent.click(getTrigger())
        fireEvent.click(getTrigger())

        expect(getTrigger().getAttribute("aria-expanded")).toBe("false")
        expect(screen.queryByRole("menu")).toBeNull()
    })

    it("sem ícone, o botão mostra o texto do rótulo com a seta no fim", () => {
        renderMenu()
        const trigger = getTrigger()
        const arrow = trigger.querySelector("svg")
        assert.isNotNull(arrow)

        expect(trigger.textContent).toBe("Ações")
        expect(trigger.lastChild).toBe(arrow)
        expect(arrow.getAttribute("aria-hidden")).toBe("true")
    })

    it("com ícone, o botão mostra só o ícone e o rótulo é o nome acessível", () => {
        renderMenu({ icon: "menu" })
        const trigger = getTrigger()

        expect(trigger.textContent).toBe("")
        expect(trigger.getAttribute("aria-label")).toBe("Ações")
        expect(trigger.querySelectorAll("svg")).toHaveLength(1)
    })

    it("com ícone, o botão também informa aberto e fechado", () => {
        renderMenu({ icon: "menu" })

        expect(getTrigger().getAttribute("aria-expanded")).toBe("false")
        fireEvent.click(getTrigger())
        expect(getTrigger().getAttribute("aria-expanded")).toBe("true")
    })

    it("fica no lugar onde é usado, sem subir para o fim da página", () => {
        const { container } = renderMenu()

        expect(container.querySelector("[role=menu]")).toBeTruthy()
        expect(container.contains(getTrigger())).toBe(true)
    })

    it("aberto, não trava a rolagem da página nem deixa o resto inerte", () => {
        renderMenu()

        fireEvent.click(getTrigger())

        expect(document.body.classList.contains("uk-scroll-locked")).toBe(false)
        expect(document.querySelector("[inert]")).toBeNull()
    })

    it("não escreve nenhum texto próprio: só aparece o que foi passado", () => {
        const { container } = renderMenu()

        fireEvent.click(getTrigger())

        expect(container.textContent).toBe("AçõesEditarDuplicarExcluir")
    })

    it("recusa o menu sem rótulo, sem opções ou sem onSelect, e opção sem id ou sem rótulo, pela checagem de tipos", () => {
        const complete = createProps()

        expectTypeOf(complete).toExtend<DropdownMenuProps>()
        const requiredProps: (keyof DropdownMenuProps)[] = ["label", "items", "onSelect"]
        for (const missing of requiredProps) {
            expectTypeOf<Omit<typeof complete, typeof missing>>().not.toExtend<DropdownMenuProps>()
        }
        type Item = DropdownMenuProps["items"][number]
        expectTypeOf<{ id: string; label: string }>().toExtend<Item>()
        expectTypeOf<{ id: string }>().not.toExtend<Item>()
        expectTypeOf<{ label: string }>().not.toExtend<Item>()
    })

    it("não tem violação de acessibilidade fechado, aberto e com ícone", async () => {
        const { container, rerender } = renderMenu()
        expect(await runAxe(container)).toEqual([])

        fireEvent.click(getTrigger())
        expect(await runAxe(container)).toEqual([])

        rerender(<DropdownMenu {...createProps({ icon: "menu" })} />)
        expect(await runAxe(container)).toEqual([])
    })

    it("com rótulo vazio, a verificação de acessibilidade acusa botão sem nome", async () => {
        const { container } = renderMenu({ label: "", icon: "menu" })

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
    })
})

function openMenu(): void {
    fireEvent.click(getTrigger())
}

function pressKey(key: string): boolean {
    return fireEvent.keyDown(document.activeElement ?? document.body, { key })
}

describe("DropdownMenu: setas e escolha de uma opção", () => {
    it("seta para baixo leva o foco à opção seguinte", () => {
        renderMenu()
        openMenu()

        pressKey("ArrowDown")

        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Duplicar" }))
    })

    it("seta para cima leva o foco à opção anterior", () => {
        renderMenu()
        openMenu()
        pressKey("ArrowDown")
        pressKey("ArrowDown")

        pressKey("ArrowUp")

        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Duplicar" }))
    })

    it("da última opção, a seta para baixo volta à primeira", () => {
        renderMenu()
        openMenu()
        screen.getByRole("menuitem", { name: "Excluir" }).focus()

        pressKey("ArrowDown")

        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Editar" }))
    })

    it("da primeira opção, a seta para cima vai à última", () => {
        renderMenu()
        openMenu()

        pressKey("ArrowUp")

        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Excluir" }))
    })

    it("com uma opção só, as setas mantêm o foco nela", () => {
        renderMenu({ items: [{ id: "unica", label: "Única" }] })
        openMenu()

        pressKey("ArrowDown")
        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Única" }))

        pressKey("ArrowUp")
        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Única" }))
    })

    it("as setas não rolam a página enquanto movem o foco", () => {
        renderMenu()
        openMenu()

        expect(pressKey("ArrowDown")).toBe(false)
        expect(pressKey("ArrowUp")).toBe(false)
    })

    it("Home vai à primeira opção e End vai à última", () => {
        renderMenu()
        openMenu()

        pressKey("End")
        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Excluir" }))

        pressKey("Home")
        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Editar" }))
    })

    it("outras teclas não mexem no foco", () => {
        renderMenu()
        openMenu()

        expect(pressKey("a")).toBe(true)

        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Editar" }))
    })

    it("escolher uma opção chama onSelect com o id dela", () => {
        const { props } = renderMenu()
        openMenu()

        fireEvent.click(screen.getByRole("menuitem", { name: "Duplicar" }))

        expect(props.onSelect).toHaveBeenCalledExactlyOnceWith("duplicar")
    })

    it("escolher uma opção fecha o menu e devolve o foco ao botão", () => {
        renderMenu()
        openMenu()

        fireEvent.click(screen.getByRole("menuitem", { name: "Excluir" }))

        expect(screen.queryByRole("menu")).toBeNull()
        expect(getTrigger().getAttribute("aria-expanded")).toBe("false")
        expect(document.activeElement).toBe(getTrigger())
    })

    it("abrir o menu e fechá-lo pelo botão sem escolher não chama onSelect", () => {
        const { props } = renderMenu()

        openMenu()
        fireEvent.click(getTrigger())

        expect(props.onSelect).not.toHaveBeenCalled()
    })

    it("depois de escolher, o menu pode ser aberto de novo com o foco na primeira opção", () => {
        renderMenu()
        openMenu()
        fireEvent.click(screen.getByRole("menuitem", { name: "Excluir" }))

        openMenu()

        expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: "Editar" }))
    })
})

function renderMenuWithOutside(overrides: Partial<DropdownMenuProps> = {}) {
    const props = createProps(overrides)
    const view = render(
        <>
            <DropdownMenu {...props} />
            <button type="button">Fora</button>
        </>
    )
    return { props, outside: screen.getByRole("button", { name: "Fora" }), ...view }
}

describe("DropdownMenu: Esc, perda de foco e limpeza", () => {
    it("Esc fecha o menu e devolve o foco ao botão", () => {
        renderMenu()
        openMenu()
        pressKey("ArrowDown")

        pressKey("Escape")

        expect(screen.queryByRole("menu")).toBeNull()
        expect(getTrigger().getAttribute("aria-expanded")).toBe("false")
        expect(document.activeElement).toBe(getTrigger())
    })

    it("Esc com o foco no botão e o menu aberto também fecha o menu", () => {
        renderMenu()
        openMenu()
        getTrigger().focus()

        pressKey("Escape")

        expect(screen.queryByRole("menu")).toBeNull()
    })

    it("Esc não escolhe nenhuma opção", () => {
        const { props } = renderMenu()
        openMenu()

        pressKey("Escape")

        expect(props.onSelect).not.toHaveBeenCalled()
    })

    it("Esc com o menu fechado não é parado e continua chegando a quem está acima", () => {
        const onEscape = vi.fn()
        render(
            <div onKeyDown={onEscape}>
                <DropdownMenu {...createProps()} />
            </div>
        )
        getTrigger().focus()

        pressKey("Escape")

        expect(onEscape).toHaveBeenCalledTimes(1)
    })

    it("dentro de um diálogo, o Esc fecha só o menu e o diálogo continua aberto", () => {
        const onCloseModal = vi.fn()
        render(
            <Modal open onClose={onCloseModal} title="Diálogo" closeLabel="Fechar diálogo">
                <DropdownMenu {...createProps()} />
            </Modal>
        )
        openMenu()

        pressKey("Escape")

        expect(screen.queryByRole("menu")).toBeNull()
        expect(onCloseModal).not.toHaveBeenCalled()

        pressKey("Escape")

        expect(onCloseModal).toHaveBeenCalledTimes(1)
    })

    it("o foco indo para fora do menu fecha o menu sem escolher opção", () => {
        const { props, outside } = renderMenuWithOutside()
        openMenu()

        act(() => outside.focus())

        expect(screen.queryByRole("menu")).toBeNull()
        expect(getTrigger().getAttribute("aria-expanded")).toBe("false")
        expect(document.activeElement).toBe(outside)
        expect(props.onSelect).not.toHaveBeenCalled()
    })

    it("o foco indo do botão para uma opção não fecha o menu", () => {
        renderMenuWithOutside()
        openMenu()

        act(() => getTrigger().focus())
        act(() => screen.getByRole("menuitem", { name: "Duplicar" }).focus())

        expect(screen.getByRole("menu")).toBeTruthy()
    })

    it("o foco saindo da página, sem nenhum elemento para receber, fecha o menu sem escolher opção", () => {
        const { props } = renderMenuWithOutside()
        openMenu()

        fireEvent.blur(screen.getByRole("menuitem", { name: "Editar" }), { relatedTarget: null })

        expect(screen.queryByRole("menu")).toBeNull()
        expect(getTrigger().getAttribute("aria-expanded")).toBe("false")
        expect(props.onSelect).not.toHaveBeenCalled()
    })

    it("o foco voltando da primeira opção para o botão não fecha o menu", () => {
        renderMenuWithOutside()
        openMenu()

        fireEvent.blur(screen.getByRole("menuitem", { name: "Editar" }), { relatedTarget: getTrigger() })

        expect(screen.getByRole("menu")).toBeTruthy()
    })

    it("apertar o botão do mouse numa parte do painel sem opção não tira o foco do menu", () => {
        renderMenuWithOutside()
        openMenu()

        const notPrevented = fireEvent.mouseDown(screen.getByRole("menu"))

        expect(notPrevented).toBe(false)
    })

    it("apertar o botão do mouse numa opção não tira o foco do menu, e o clique ainda escolhe e fecha", () => {
        const { props } = renderMenuWithOutside()
        openMenu()
        const option = screen.getByRole("menuitem", { name: "Duplicar" })

        const notPrevented = fireEvent.mouseDown(option)
        fireEvent.click(option)

        expect(notPrevented).toBe(false)
        expect(props.onSelect).toHaveBeenCalledWith("duplicar")
        expect(screen.queryByRole("menu")).toBeNull()
    })

    it("com o menu aberto, apertar o botão do mouse no botão não tira o foco do menu, e o clique ainda fecha", () => {
        renderMenuWithOutside()
        openMenu()

        const notPrevented = fireEvent.mouseDown(getTrigger())
        fireEvent.click(getTrigger())

        expect(notPrevented).toBe(false)
        expect(screen.queryByRole("menu")).toBeNull()
        expect(document.activeElement).toBe(getTrigger())
    })

    it("com o menu fechado, apertar o botão do mouse no botão segue o comportamento normal", () => {
        renderMenuWithOutside()

        const notPrevented = fireEvent.mouseDown(getTrigger())
        fireEvent.click(getTrigger())

        expect(notPrevented).toBe(true)
        expect(screen.getByRole("menu")).toBeTruthy()
    })

    it("clicar fora fecha o menu sem escolher opção", () => {
        const { props, outside } = renderMenuWithOutside()
        openMenu()

        fireEvent.pointerDown(outside)

        expect(screen.queryByRole("menu")).toBeNull()
        expect(props.onSelect).not.toHaveBeenCalled()
    })

    it("tocar numa área sem nada focável fora do menu fecha o menu", () => {
        renderMenuWithOutside()
        openMenu()

        fireEvent.pointerDown(document.body)

        expect(screen.queryByRole("menu")).toBeNull()
    })

    it("apertar o botão do mouse dentro do menu, no botão ou numa opção, não fecha o menu", () => {
        renderMenuWithOutside()
        openMenu()

        fireEvent.pointerDown(getTrigger())
        fireEvent.pointerDown(screen.getByRole("menuitem", { name: "Duplicar" }))

        expect(screen.getByRole("menu")).toBeTruthy()
    })

    it("com o menu fechado, não ouve cliques fora", () => {
        const addSpy = vi.spyOn(document, "addEventListener")
        renderMenuWithOutside()

        expect(addSpy.mock.calls.some(([type]) => type === "pointerdown")).toBe(false)
        addSpy.mockRestore()
    })

    it("nenhum ouvinte fica ativo depois de fechar ou de sair da tela", () => {
        const addSpy = vi.spyOn(document, "addEventListener")
        const removeSpy = vi.spyOn(document, "removeEventListener")
        const { unmount } = renderMenuWithOutside()
        const pointerListeners = () => ({
            added: addSpy.mock.calls.filter(([type]) => type === "pointerdown").length,
            removed: removeSpy.mock.calls.filter(([type]) => type === "pointerdown").length
        })

        openMenu()
        expect(pointerListeners()).toEqual({ added: 1, removed: 0 })

        fireEvent.click(getTrigger())
        expect(pointerListeners()).toEqual({ added: 1, removed: 1 })

        openMenu()
        unmount()
        expect(pointerListeners()).toEqual({ added: 2, removed: 2 })
        addSpy.mockRestore()
        removeSpy.mockRestore()
    })
})
