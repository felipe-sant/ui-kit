import type { ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import DropdownMenu from "../DropdownMenu.tsx"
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
        for (const missing of ["label", "items", "onSelect"] as const) {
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
