import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import SearchInput from "../SearchInput.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof SearchInput>

const SEARCH_ICON_SIZE = 16
const CLOSE_ICON_SIZE = 20

const renderSearch = (props: Partial<Props> = {}) =>
    render(<SearchInput label="Buscar projetos" clearLabel="Limpar busca" value="" onChange={vi.fn()} {...props} />)

const getField = () => screen.getByRole("searchbox", { name: "Buscar projetos" })

describe("SearchInput", () => {
    it("é um campo de busca com o rótulo como nome, lido só pelo leitor de tela", () => {
        const { container } = renderSearch()
        const label = container.querySelector("label")

        expect(getField().getAttribute("type")).toBe("search")
        expect(label?.textContent).toBe("Buscar projetos")
        expect(label?.querySelector(".uk-visually-hidden")).toBeTruthy()
    })

    it("mostra o valor e o texto de exemplo recebidos", () => {
        renderSearch({ value: "react", placeholder: "Digite para buscar" })

        expect(getField()).toHaveProperty("value", "react")
        expect(getField().getAttribute("placeholder")).toBe("Digite para buscar")
    })

    it("repassa o nome, o identificador e o limite de caracteres ao campo", () => {
        renderSearch({ name: "busca", id: "campo-busca", maxLength: 40 })

        expect(getField().getAttribute("name")).toBe("busca")
        expect(getField().id).toBe("campo-busca")
        expect(getField().getAttribute("maxlength")).toBe("40")
    })

    it("mostra a lupa de 16 pixels escondida do leitor de tela", () => {
        const { container } = renderSearch()
        const icon = container.querySelector(".uk-search-input__icon svg")

        expect(icon?.getAttribute("width")).toBe(String(SEARCH_ICON_SIZE))
        expect(icon?.getAttribute("aria-hidden")).toBe("true")
    })

    it("digitar avisa o novo texto exatamente como veio", () => {
        const onChange = vi.fn()
        renderSearch({ onChange })

        fireEvent.change(getField(), { target: { value: "  react  " } })

        expect(onChange).toHaveBeenCalledExactlyOnceWith("  react  ")
    })

    it("não mostra o botão de limpar com o campo vazio", () => {
        renderSearch({ value: "" })

        expect(screen.queryByRole("button")).toBeNull()
    })

    it.each([" ", "   ", "\t", " \t "])("não mostra o botão de limpar quando o texto só tem espaços (%j) e os mantém no campo", (value) => {
        renderSearch({ value })

        expect(screen.queryByRole("button")).toBeNull()
        expect(getField()).toHaveProperty("value", value)
    })

    it.each(["\n", " \t\n "])("não mostra o botão de limpar quando o texto tem quebra de linha e mais nada (%j)", (value) => {
        renderSearch({ value })

        expect(screen.queryByRole("button")).toBeNull()
    })

    it("mostra o botão de limpar com o nome recebido e o ícone de fechar de 20 pixels", () => {
        renderSearch({ value: "react" })
        const button = screen.getByRole("button", { name: "Limpar busca" })
        const icon = button.querySelector("svg")

        expect(icon?.getAttribute("width")).toBe(String(CLOSE_ICON_SIZE))
        expect(button.getAttribute("type")).toBe("button")
    })

    it("mostra o botão de limpar com texto de verdade e espaços ao redor", () => {
        renderSearch({ value: "  react  " })

        expect(screen.getByRole("button", { name: "Limpar busca" })).toBeTruthy()
    })

    it("limpar devolve o foco ao campo", () => {
        renderSearch({ value: "react" })
        const button = screen.getByRole("button", { name: "Limpar busca" })
        button.focus()

        fireEvent.click(button)

        expect(document.activeElement).toBe(getField())
    })

    it("limpar avisa o texto vazio e avisa a limpeza", () => {
        const onChange = vi.fn()
        const onClear = vi.fn()
        renderSearch({ value: "react", onChange, onClear })

        fireEvent.click(screen.getByRole("button", { name: "Limpar busca" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("")
        expect(onClear).toHaveBeenCalledOnce()
    })

    it("limpar sem aviso de limpeza avisa só o texto vazio", () => {
        const onChange = vi.fn()
        renderSearch({ value: "react", onChange })

        fireEvent.click(screen.getByRole("button", { name: "Limpar busca" }))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("")
    })

    it("o botão de limpar é nativo, então Enter e Espaço o acionam pelo navegador", () => {
        renderSearch({ value: "react" })
        const button = screen.getByRole("button", { name: "Limpar busca" })

        button.focus()

        expect(button.tagName).toBe("BUTTON")
        expect(document.activeElement).toBe(button)
    })

    it("o campo vem antes do botão de limpar na ordem do foco", () => {
        renderSearch({ value: "react" })
        const field = getField()
        const button = screen.getByRole("button", { name: "Limpar busca" })

        expect(field.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
        expect(field.getAttribute("tabindex")).toBeNull()
        expect(button.getAttribute("tabindex")).toBeNull()
    })

    it("não trata a tecla Esc: o navegador age sozinho", () => {
        const onChange = vi.fn()
        const onClear = vi.fn()
        renderSearch({ value: "react", onChange, onClear })

        const notCancelled = fireEvent.keyDown(getField(), { key: "Escape" })

        expect(notCancelled).toBe(true)
        expect(onChange).not.toHaveBeenCalled()
        expect(onClear).not.toHaveBeenCalled()
    })

    it("não escreve nenhum texto próprio: só aparece o que foi passado", () => {
        const { container } = renderSearch({ value: "react" })

        expect(container.textContent).toBe("Buscar projetos")
        expect(screen.getByRole("button").getAttribute("aria-label")).toBe("Limpar busca")
    })

    it("com o nome do botão de limpar vazio renderiza sem defesa e a verificação acusa botão sem nome", async () => {
        const { container } = renderSearch({ value: "react", clearLabel: "  " })

        expect(await runAxe(container)).toContain("button-name: Buttons must have discernible text")
    })

    it("com o rótulo vazio renderiza sem defesa e a verificação acusa campo sem nome", async () => {
        const { container } = renderSearch({ label: "  " })

        expect(await runAxe(container)).toContain("label: Form elements must have labels")
    })

    it("recusa rótulo, nome do botão, valor ou ação faltando pela checagem de tipos", () => {
        const complete = { label: "Buscar", clearLabel: "Limpar", value: "", onChange: () => {} }

        expectTypeOf(complete).toExtend<Props>()
        const requiredProps: (keyof typeof complete)[] = ["label", "clearLabel", "value", "onChange"]
        for (const missing of requiredProps) {
            expectTypeOf<Omit<typeof complete, typeof missing>>().not.toExtend<Props>()
        }
    })

    it("não tem violação de acessibilidade vazio e preenchido", async () => {
        const { container, rerender } = renderSearch()
        expect(await runAxe(container)).toEqual([])

        rerender(<SearchInput label="Buscar projetos" clearLabel="Limpar busca" value="react" placeholder="Buscar" onChange={vi.fn()} />)
        expect(await runAxe(container)).toEqual([])
    })
})
