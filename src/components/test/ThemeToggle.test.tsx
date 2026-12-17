import { createRef, type ComponentProps } from "react"
import { renderToString } from "react-dom/server"
import { hydrateRoot } from "react-dom/client"
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest"
import ThemeToggle from "../ThemeToggle.tsx"
import installMatchMedia from "../../testing/mockMatchMedia.ts"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof ThemeToggle>
type Value = Props["value"]

const baseProps: Props = {
    value: "system",
    onChange: () => {},
    label: "Tema",
    lightLabel: "Claro",
    darkLabel: "Escuro",
    systemLabel: "Sistema"
}

const renderToggle = (props: Partial<Props> = {}) => render(<ThemeToggle {...baseProps} {...props} />)

const radioNamed = (name: string) => screen.getByRole("radio", { name })

describe("ThemeToggle", () => {
    beforeEach(() => {
        document.documentElement.removeAttribute("data-theme")
    })

    afterEach(() => {
        document.documentElement.removeAttribute("data-theme")
    })

    it("anuncia o grupo com o nome recebido e três opções, só a do valor selecionada", () => {
        renderToggle({ value: "dark" })

        expect(screen.getByRole("radiogroup", { name: "Tema" })).toBeTruthy()
        expect(screen.getAllByRole("radio")).toHaveLength(3)
        expect(radioNamed("Claro").getAttribute("aria-checked")).toBe("false")
        expect(radioNamed("Escuro").getAttribute("aria-checked")).toBe("true")
        expect(radioNamed("Sistema").getAttribute("aria-checked")).toBe("false")
    })

    it("só a opção selecionada é parada do Tab", () => {
        renderToggle({ value: "dark" })

        expect(radioNamed("Escuro").getAttribute("tabindex")).toBe("0")
        expect(radioNamed("Claro").getAttribute("tabindex")).toBe("-1")
        expect(radioNamed("Sistema").getAttribute("tabindex")).toBe("-1")
    })

    it("clicar numa opção aplica na raiz e avisa uma vez com o valor", () => {
        const onChange = vi.fn()
        renderToggle({ value: "system", onChange })

        fireEvent.click(radioNamed("Escuro"))

        expect(document.documentElement.getAttribute("data-theme")).toBe("dark")
        expect(onChange).toHaveBeenCalledTimes(1)
        expect(onChange).toHaveBeenCalledWith("dark")
    })

    it("escolher sistema tira o atributo de tema da raiz", () => {
        document.documentElement.setAttribute("data-theme", "dark")
        const onChange = vi.fn()
        renderToggle({ value: "dark", onChange })

        fireEvent.click(radioNamed("Sistema"))

        expect(document.documentElement.hasAttribute("data-theme")).toBe(false)
        expect(onChange).toHaveBeenCalledWith("system")
    })

    it("escolher a opção já selecionada não avisa nem mexe na raiz", () => {
        const onChange = vi.fn()
        renderToggle({ value: "system", onChange })

        fireEvent.click(radioNamed("Sistema"))

        expect(onChange).not.toHaveBeenCalled()
        expect(document.documentElement.hasAttribute("data-theme")).toBe(false)
    })

    it("seta para a direita e para baixo vão à opção seguinte e a escolhem", () => {
        const onChange = vi.fn()
        renderToggle({ value: "light", onChange })

        fireEvent.keyDown(radioNamed("Claro"), { key: "ArrowRight" })
        expect(onChange).toHaveBeenLastCalledWith("dark")
        expect(document.activeElement).toBe(radioNamed("Escuro"))

        fireEvent.keyDown(radioNamed("Claro"), { key: "ArrowDown" })
        expect(onChange).toHaveBeenLastCalledWith("dark")
    })

    it("seta para a esquerda e para cima vão à opção anterior e a escolhem", () => {
        const onChange = vi.fn()
        renderToggle({ value: "dark", onChange })

        fireEvent.keyDown(radioNamed("Escuro"), { key: "ArrowLeft" })
        expect(onChange).toHaveBeenLastCalledWith("light")
        expect(document.activeElement).toBe(radioNamed("Claro"))

        fireEvent.keyDown(radioNamed("Escuro"), { key: "ArrowUp" })
        expect(onChange).toHaveBeenLastCalledWith("light")
    })

    it("a seta para a direita na última opção volta à primeira", () => {
        const onChange = vi.fn()
        renderToggle({ value: "system", onChange })

        fireEvent.keyDown(radioNamed("Sistema"), { key: "ArrowRight" })

        expect(onChange).toHaveBeenLastCalledWith("light")
    })

    it("a seta para a esquerda na primeira opção vai à última", () => {
        const onChange = vi.fn()
        renderToggle({ value: "light", onChange })

        fireEvent.keyDown(radioNamed("Claro"), { key: "ArrowLeft" })

        expect(onChange).toHaveBeenLastCalledWith("system")
    })

    it("Home e End vão à primeira e à última opção e as escolhem", () => {
        const onChange = vi.fn()
        renderToggle({ value: "dark", onChange })

        fireEvent.keyDown(radioNamed("Escuro"), { key: "End" })
        expect(onChange).toHaveBeenLastCalledWith("system")
        expect(document.activeElement).toBe(radioNamed("Sistema"))

        fireEvent.keyDown(radioNamed("Escuro"), { key: "Home" })
        expect(onChange).toHaveBeenLastCalledWith("light")
        expect(document.activeElement).toBe(radioNamed("Claro"))
    })

    it("Enter e Espaço não têm a ação nativa do botão cancelada", () => {
        renderToggle({ value: "dark" })

        expect(fireEvent.keyDown(radioNamed("Escuro"), { key: "Enter" })).toBe(true)
        expect(fireEvent.keyDown(radioNamed("Escuro"), { key: " " })).toBe(true)
    })

    it("as setas têm a rolagem da página cancelada", () => {
        renderToggle({ value: "dark" })

        expect(fireEvent.keyDown(radioNamed("Escuro"), { key: "ArrowRight" })).toBe(false)
    })

    it("com sistema selecionado, a troca da preferência do sistema não muda a seleção nem escreve na raiz", () => {
        const matchMedia = installMatchMedia({ "(prefers-color-scheme: dark)": false })
        renderToggle({ value: "system" })

        act(() => matchMedia.setMatches("(prefers-color-scheme: dark)", true))

        expect(radioNamed("Sistema").getAttribute("aria-checked")).toBe("true")
        expect(document.documentElement.hasAttribute("data-theme")).toBe(false)
        matchMedia.restore()
    })

    it("outras teclas não escolhem nada", () => {
        const onChange = vi.fn()
        renderToggle({ value: "dark", onChange })

        fireEvent.keyDown(radioNamed("Escuro"), { key: "a" })

        expect(onChange).not.toHaveBeenCalled()
    })

    it("ao aparecer não escreve na raiz, mesmo com o valor diferente do atributo", () => {
        document.documentElement.setAttribute("data-theme", "dark")

        renderToggle({ value: "light" })

        expect(document.documentElement.getAttribute("data-theme")).toBe("dark")
    })

    it("quando o valor recebido muda depois de aparecer, aplica o novo valor na raiz", () => {
        const { rerender } = renderToggle({ value: "light" })

        rerender(<ThemeToggle {...baseProps} value="dark" />)
        expect(document.documentElement.getAttribute("data-theme")).toBe("dark")

        rerender(<ThemeToggle {...baseProps} value="system" />)
        expect(document.documentElement.hasAttribute("data-theme")).toBe(false)
    })

    it("no formato só ícone as opções não têm texto visível e o nome é acessível", () => {
        renderToggle({ variant: "icon" })

        screen.getAllByRole("radio").forEach((radio) => {
            expect(radio.textContent).toBe("")
            expect(radio.querySelector("svg")).not.toBeNull()
        })
        expect(radioNamed("Claro").getAttribute("aria-label")).toBe("Claro")
    })

    it("o formato padrão é só ícone", () => {
        renderToggle()

        expect(radioNamed("Escuro").textContent).toBe("")
    })

    it("no formato com texto mostra o ícone e o nome de cada opção", () => {
        renderToggle({ variant: "labeled" })

        screen.getAllByRole("radio").forEach((radio) => {
            expect(radio.querySelector("svg")).not.toBeNull()
        })
        expect(radioNamed("Claro").textContent).toBe("Claro")
        expect(radioNamed("Escuro").textContent).toBe("Escuro")
        expect(radioNamed("Sistema").textContent).toBe("Sistema")
    })

    it("repassa a referência do grupo", () => {
        const ref = createRef<HTMLDivElement>()
        renderToggle({ ref })

        expect(ref.current).toBe(screen.getByRole("radiogroup"))
    })

    it("recusa a falta de propriedades obrigatórias e valor fora da lista pela checagem de tipos", () => {
        expectTypeOf<Omit<Props, "value">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "onChange">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "label">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "lightLabel">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "darkLabel">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "systemLabel">>().not.toExtend<Props>()
        expectTypeOf<Value>().toEqualTypeOf<"light" | "dark" | "system">()
        expectTypeOf<Props["onChange"]>().toEqualTypeOf<(value: Value) => void>()
    })

    it("não tem violação de acessibilidade nos dois formatos e com cada valor", async () => {
        const values: Value[] = ["light", "dark", "system"]
        for (const value of values) {
            for (const variant of ["icon", "labeled"] as const) {
                const { container, unmount } = renderToggle({ value, variant })
                expect(await runAxe(container)).toEqual([])
                unmount()
            }
        }
    })

    it("desenhado no servidor e ativado no navegador não dá aviso de diferença", async () => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
        const container = document.createElement("div")
        document.body.appendChild(container)
        container.innerHTML = renderToString(<ThemeToggle {...baseProps} value="dark" variant="labeled" />)

        await act(async () => {
            hydrateRoot(container, <ThemeToggle {...baseProps} value="dark" variant="labeled" />)
        })

        expect(consoleError).not.toHaveBeenCalled()
        expect(screen.getByRole("radio", { name: "Escuro" }).getAttribute("aria-checked")).toBe("true")
        consoleError.mockRestore()
        container.remove()
    })
})
