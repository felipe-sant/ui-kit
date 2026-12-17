import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import FilterGroup from "../FilterGroup.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof FilterGroup>

const CHECK_ICON_SIZE = 14

const options = [
    { value: "web", label: "Web" },
    { value: "mobile", label: "Mobile" },
    { value: "api", label: "API" }
]

const renderGroup = (props: Partial<Props> = {}) =>
    render(<FilterGroup label="Filtrar por área" options={options} value={[]} onChange={vi.fn()} {...props} />)

describe("FilterGroup", () => {
    it("é um grupo com o nome recebido e um botão por opção, na ordem recebida", () => {
        renderGroup()

        expect(screen.getByRole("group", { name: "Filtrar por área" })).toBeTruthy()
        expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual(["Web", "Mobile", "API"])
    })

    it("marca cada botão como ativo ou inativo para o leitor de tela", () => {
        renderGroup({ value: ["mobile"] })

        expect(screen.getAllByRole("button").map((button) => button.getAttribute("aria-pressed"))).toEqual(["false", "true", "false"])
    })

    it("os botões são nativos e do tipo botão", () => {
        renderGroup()

        for (const button of screen.getAllByRole("button")) {
            expect(button.tagName).toBe("BUTTON")
            expect(button.getAttribute("type")).toBe("button")
            expect(button.classList.contains("uk-filter-group__button")).toBe(true)
        }
    })

    it("todo botão reserva o ícone de confirmação de 14 pixels antes do rótulo, escondido do leitor de tela, para a largura não mudar", () => {
        renderGroup({ value: ["web"] })

        for (const button of screen.getAllByRole("button")) {
            const icon = button.querySelector("svg")

            expect(icon?.getAttribute("width")).toBe(String(CHECK_ICON_SIZE))
            expect(icon?.getAttribute("aria-hidden")).toBe("true")
            expect(button.firstElementChild?.contains(icon ?? null)).toBe(true)
            expect(button.firstElementChild?.classList.contains("uk-filter-group__check")).toBe(true)
        }
    })

    it("o ícone reservado não entra no nome do botão nem no texto", () => {
        const { container } = renderGroup({ value: ["web"] })

        expect(screen.getByRole("button", { name: "Web" })).toBeTruthy()
        expect(container.textContent).toBe("WebMobileAPI")
    })

    it("acionar um filtro inativo o acrescenta e mantém os outros ativos", () => {
        const onChange = vi.fn()
        renderGroup({ value: ["api"], onChange })

        fireEvent.click(screen.getByRole("button", { name: "Web" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith(["web", "api"])
    })

    it("avisa a nova lista sempre na ordem das opções", () => {
        const onChange = vi.fn()
        renderGroup({ value: ["web"], onChange })

        fireEvent.click(screen.getByRole("button", { name: "Mobile" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith(["web", "mobile"])
    })

    it("acionar um filtro ativo o retira e mantém os outros", () => {
        const onChange = vi.fn()
        renderGroup({ value: ["web", "mobile", "api"], onChange })

        fireEvent.click(screen.getByRole("button", { name: "Mobile" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith(["web", "api"])
    })

    it("desligar o único ativo avisa a lista vazia", () => {
        const onChange = vi.fn()
        renderGroup({ value: ["web"], onChange })

        fireEvent.click(screen.getByRole("button", { name: "Web" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith([])
    })

    it("mostra vários filtros ativos ao mesmo tempo", () => {
        renderGroup({ value: ["web", "api"] })

        expect(screen.getAllByRole("button", { pressed: true }).map((button) => button.textContent)).toEqual(["Web", "API"])
    })

    it("não mostra valor fora das opções e o descarta da próxima lista avisada", () => {
        const onChange = vi.fn()
        renderGroup({ value: ["web", "desconhecido"], onChange })

        expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1)

        fireEvent.click(screen.getByRole("button", { name: "API" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith(["web", "api"])
    })

    it("não altera a lista recebida", () => {
        const value = ["web"]
        renderGroup({ value })

        fireEvent.click(screen.getByRole("button", { name: "API" }))

        expect(value).toEqual(["web"])
    })

    it("os botões recebem foco", () => {
        renderGroup()
        const [first] = screen.getAllByRole("button")

        first?.focus()

        expect(document.activeElement).toBe(first)
    })

    it("com a lista de opções vazia não renderiza nada e não gera erro", () => {
        const { container } = renderGroup({ options: [] })

        expect(container.innerHTML).toBe("")
    })

    it("não escreve nenhum texto próprio: só aparece o que foi passado", () => {
        const { container } = renderGroup({ value: ["web"] })

        expect(container.textContent).toBe("WebMobileAPI")
    })

    it("com rótulo de opção vazio renderiza sem defesa e a verificação acusa botão sem nome", async () => {
        const { container } = renderGroup({ options: [{ value: "web", label: "  " }] })

        expect(await runAxe(container)).toContain("button-name: Buttons must have discernible text")
    })

    it("recusa nome, opções, valor ou ação faltando pela checagem de tipos", () => {
        const complete = { label: "Filtrar", options, value: [], onChange: () => {} }

        expectTypeOf(complete).toExtend<Props>()
        const requiredProps: (keyof Props)[] = ["label", "options", "value", "onChange"]
        for (const missing of requiredProps) {
            expectTypeOf<Omit<typeof complete, typeof missing>>().not.toExtend<Props>()
        }
    })

    it("não tem violação de acessibilidade sem ativo e com vários ativos", async () => {
        const { container, rerender } = renderGroup()
        expect(await runAxe(container)).toEqual([])

        rerender(<FilterGroup label="Filtrar por área" options={options} value={["web", "api"]} onChange={vi.fn()} />)
        expect(await runAxe(container)).toEqual([])
    })
})
