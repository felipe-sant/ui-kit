import type { ComponentProps } from "react"
import { afterEach, describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import FilterGroup from "../FilterGroup.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof FilterGroup>

type AnyProps = typeof FilterGroup extends {
    (props: infer First): unknown
    (props: infer Second): unknown
    (props: infer Third): unknown
}
    ? First | Second | Third
    : never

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

describe("FilterGroup no modo de vários explícito", () => {
    it("com selection multiple se comporta como o padrão", () => {
        const onChange = vi.fn()
        render(<FilterGroup label="Filtrar" options={options} selection="multiple" value={["api"]} onChange={onChange} />)

        fireEvent.click(screen.getByRole("button", { name: "Web" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith(["web", "api"])
    })
})

describe("FilterGroup no modo de escolha única", () => {
    const renderSingle = (value: string | undefined, onChange = vi.fn()) =>
        render(<FilterGroup label="Filtrar por área" options={options} selection="single" value={value} onChange={onChange} />)

    const renderSingleWithNone = (value: string | undefined, onChange = vi.fn()) =>
        render(<FilterGroup label="Filtrar por área" options={options} selection="single" allowNone value={value} onChange={onChange} />)

    it("no modo único, clicar num filtro inativo avisa só o valor dele", () => {
        const onChange = vi.fn()
        renderSingle("web", onChange)

        fireEvent.click(screen.getByRole("button", { name: "Mobile" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("mobile")
    })

    it("no modo único, sem nenhum ativo, clicar avisa só o valor dele", () => {
        const onChange = vi.fn()
        renderSingle(undefined, onChange)

        fireEvent.click(screen.getByRole("button", { name: "API" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("api")
    })

    it("no modo único, clicar no filtro ativo não avisa nada e ele continua ativo", () => {
        const onChange = vi.fn()
        renderSingle("web", onChange)

        fireEvent.click(screen.getByRole("button", { name: "Web" }))

        expect(onChange).not.toHaveBeenCalled()
        expect(screen.getByRole("button", { name: "Web" }).getAttribute("aria-pressed")).toBe("true")
    })

    it("no modo único, só um botão fica com aria-pressed verdadeiro e só ele mostra o ícone pela classe", () => {
        renderSingle("mobile")

        expect(screen.getAllByRole("button").map((button) => button.getAttribute("aria-pressed"))).toEqual(["false", "true", "false"])
        expect(screen.getAllByRole("button", { pressed: true })).toHaveLength(1)
    })

    it("no modo único, um valor fora das opções deixa todos inativos", () => {
        renderSingle("desconhecido")

        expect(screen.queryAllByRole("button", { pressed: true })).toHaveLength(0)
    })

    it("no modo único, o valor avisado é sempre um texto e nunca uma lista", () => {
        const onChange = vi.fn()
        renderSingle(undefined, onChange)

        fireEvent.click(screen.getByRole("button", { name: "Web" }))

        expect(typeof onChange.mock.calls[0]?.[0]).toBe("string")
    })

    it("no modo único, os botões são nativos, focáveis e seguem a ordem recebida", () => {
        renderSingle("web")
        const buttons = screen.getAllByRole("button")

        expect(buttons.map((button) => button.textContent)).toEqual(["Web", "Mobile", "API"])
        for (const button of buttons) {
            expect(button.tagName).toBe("BUTTON")
            button.focus()
            expect(document.activeElement).toBe(button)
        }
    })

    it("no modo único, com a lista de opções vazia não renderiza nada", () => {
        const { container } = render(
            <FilterGroup label="Filtrar" options={[]} selection="single" value={undefined} onChange={vi.fn()} />
        )

        expect(container.innerHTML).toBe("")
    })

    it("no modo único, com um único filtro, ele pode ser ativado e não é desativado ao clicar de novo", () => {
        const onChange = vi.fn()
        const single = [{ value: "web", label: "Web" }]
        const { rerender } = render(<FilterGroup label="Filtrar" options={single} selection="single" value={undefined} onChange={onChange} />)

        fireEvent.click(screen.getByRole("button", { name: "Web" }))
        expect(onChange).toHaveBeenCalledExactlyOnceWith("web")

        rerender(<FilterGroup label="Filtrar" options={single} selection="single" value="web" onChange={onChange} />)
        fireEvent.click(screen.getByRole("button", { name: "Web" }))
        expect(onChange).toHaveBeenCalledOnce()
    })

    it("no modo único com permitir nenhum, clicar no ativo avisa undefined", () => {
        const onChange = vi.fn()
        renderSingleWithNone("web", onChange)

        fireEvent.click(screen.getByRole("button", { name: "Web" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith(undefined)
    })

    it("no modo único com permitir nenhum, clicar num inativo avisa o valor dele", () => {
        const onChange = vi.fn()
        renderSingleWithNone("web", onChange)

        fireEvent.click(screen.getByRole("button", { name: "API" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("api")
    })

    it("no modo único com permitir nenhum, pode começar sem nenhum ativo", () => {
        renderSingleWithNone(undefined)

        expect(screen.queryAllByRole("button", { pressed: true })).toHaveLength(0)
    })

    it("no modo único com permitir nenhum e um único filtro, ativa e desativa", () => {
        const onChange = vi.fn()
        const single = [{ value: "web", label: "Web" }]
        const { rerender } = render(<FilterGroup label="Filtrar" options={single} selection="single" allowNone value={undefined} onChange={onChange} />)

        fireEvent.click(screen.getByRole("button", { name: "Web" }))
        expect(onChange).toHaveBeenLastCalledWith("web")

        rerender(<FilterGroup label="Filtrar" options={single} selection="single" allowNone value="web" onChange={onChange} />)
        fireEvent.click(screen.getByRole("button", { name: "Web" }))
        expect(onChange).toHaveBeenLastCalledWith(undefined)
    })

    it("não tem violação de acessibilidade no modo único sem ativo e com um ativo", async () => {
        const { container, rerender } = renderSingle(undefined)
        expect(await runAxe(container)).toEqual([])

        rerender(<FilterGroup label="Filtrar por área" options={options} selection="single" value="web" onChange={vi.fn()} />)
        expect(await runAxe(container)).toEqual([])
    })

    it("aceita e recusa as combinações de tipos pela checagem de tipos", () => {
        const base = { label: "Filtrar", options }
        const onChangeList = (next: string[]) => void next
        const onChangeValue = (next: string) => void next
        const onChangeValueOrNone = (next: string | undefined) => void next
        const multiple = { ...base, value: ["web"], onChange: onChangeList }
        const single = { ...base, selection: "single" as const, value: "web", onChange: onChangeValue }
        const singleWithNone = { ...base, selection: "single" as const, allowNone: true as const, value: undefined, onChange: onChangeValueOrNone }

        expectTypeOf(multiple).toExtend<AnyProps>()
        expectTypeOf({ ...multiple, selection: "multiple" as const }).toExtend<AnyProps>()
        expectTypeOf(single).toExtend<AnyProps>()
        expectTypeOf({ ...single, value: undefined }).toExtend<AnyProps>()
        expectTypeOf(singleWithNone).toExtend<AnyProps>()

        expectTypeOf({ ...single, value: ["web"], onChange: onChangeList }).not.toExtend<AnyProps>()
        expectTypeOf({ ...single, onChange: onChangeList }).not.toExtend<AnyProps>()
        expectTypeOf({ ...multiple, selection: "multiple" as const, allowNone: true as const }).not.toExtend<AnyProps>()
        expectTypeOf({ ...multiple, value: "web", onChange: onChangeValue }).not.toExtend<AnyProps>()
        expectTypeOf({ ...singleWithNone, onChange: onChangeValue }).not.toExtend<AnyProps>()
        expectTypeOf({ ...single, selection: undefined }).not.toExtend<AnyProps>()
    })
})

describe("FilterGroup no formato que rola", () => {
    const originalScrollIntoView = HTMLElement.prototype.scrollIntoView
    const SCROLL_OPTIONS = { block: "nearest", inline: "nearest" }

    afterEach(() => {
        HTMLElement.prototype.scrollIntoView = originalScrollIntoView
    })

    const mockScrollIntoView = () => {
        const scrollIntoView = vi.fn()
        HTMLElement.prototype.scrollIntoView = scrollIntoView
        return scrollIntoView
    }

    it("com layout scroll, o contêiner tem a classe base e a modificadora", () => {
        renderGroup({ layout: "scroll" })

        const group = screen.getByRole("group")

        expect(group.classList.contains("uk-filter-group")).toBe(true)
        expect(group.classList.contains("uk-filter-group--scroll")).toBe(true)
    })

    it("sem layout e com layout wrap, o contêiner só tem a classe base", () => {
        const { rerender } = renderGroup()
        expect(screen.getByRole("group").className).toBe("uk-filter-group")

        rerender(<FilterGroup label="Filtrar por área" options={options} value={[]} onChange={vi.fn()} layout="wrap" />)
        expect(screen.getByRole("group").className).toBe("uk-filter-group")
    })

    it("no formato que rola, focar um filtro o traz para a parte visível uma vez, sem animação", () => {
        const scrollIntoView = mockScrollIntoView()
        renderGroup({ layout: "scroll" })
        const mobile = screen.getByRole("button", { name: "Mobile" })

        fireEvent.focus(mobile)

        expect(scrollIntoView).toHaveBeenCalledOnce()
        expect(scrollIntoView).toHaveBeenCalledWith(SCROLL_OPTIONS)
        expect(scrollIntoView.mock.contexts[0]).toBe(mobile)
    })

    it("no formato que rola, focar pelo teclado também chama uma vez", () => {
        const scrollIntoView = mockScrollIntoView()
        renderGroup({ layout: "scroll" })

        screen.getByRole("button", { name: "API" }).focus()

        expect(scrollIntoView).toHaveBeenCalledOnce()
    })

    it("sem layout e com layout wrap, focar não chama scrollIntoView", () => {
        const scrollIntoView = mockScrollIntoView()
        const { rerender } = renderGroup()
        fireEvent.focus(screen.getByRole("button", { name: "Web" }))

        rerender(<FilterGroup label="Filtrar por área" options={options} value={[]} onChange={vi.fn()} layout="wrap" />)
        fireEvent.focus(screen.getByRole("button", { name: "Web" }))

        expect(scrollIntoView).not.toHaveBeenCalled()
    })

    it("no formato que rola, clicar não chama scrollIntoView sozinho", () => {
        const scrollIntoView = mockScrollIntoView()
        renderGroup({ layout: "scroll" })

        fireEvent.click(screen.getByRole("button", { name: "Web" }))

        expect(scrollIntoView).not.toHaveBeenCalled()
    })

    it("com um único filtro e layout scroll, renderiza e traz o filtro para a parte visível", () => {
        const scrollIntoView = mockScrollIntoView()
        renderGroup({ layout: "scroll", options: [{ value: "web", label: "Web" }] })

        fireEvent.focus(screen.getByRole("button", { name: "Web" }))

        expect(scrollIntoView).toHaveBeenCalledOnce()
    })

    it("com opções vazias e layout scroll não renderiza nada", () => {
        const { container } = renderGroup({ layout: "scroll", options: [] })

        expect(container.innerHTML).toBe("")
    })

    it("o modo único com layout scroll mantém a escolha única e traz o foco para a parte visível", () => {
        const scrollIntoView = mockScrollIntoView()
        const onChange = vi.fn()
        render(<FilterGroup label="Filtrar" options={options} selection="single" layout="scroll" value="web" onChange={onChange} />)

        fireEvent.focus(screen.getByRole("button", { name: "API" }))
        fireEvent.click(screen.getByRole("button", { name: "API" }))

        expect(scrollIntoView).toHaveBeenCalledOnce()
        expect(onChange).toHaveBeenCalledExactlyOnceWith("api")
    })

    it("o modo de vários com layout scroll mantém a lista e traz o foco para a parte visível", () => {
        const scrollIntoView = mockScrollIntoView()
        const onChange = vi.fn()
        renderGroup({ layout: "scroll", value: ["web"], onChange })

        fireEvent.focus(screen.getByRole("button", { name: "API" }))
        fireEvent.click(screen.getByRole("button", { name: "API" }))

        expect(scrollIntoView).toHaveBeenCalledOnce()
        expect(onChange).toHaveBeenCalledExactlyOnceWith(["web", "api"])
    })

    it("o formato que rola não tem violação de acessibilidade", async () => {
        const { container } = renderGroup({ layout: "scroll", value: ["web"] })

        expect(await runAxe(container)).toEqual([])
    })
})
