import { createRef, type ComponentProps } from "react"
import { renderToString } from "react-dom/server"
import { hydrateRoot } from "react-dom/client"
import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from "vitest"
import MotionToggle from "../MotionToggle.tsx"
import installMatchMedia, { type MatchMediaMock } from "../../testing/mockMatchMedia.ts"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof MotionToggle>
type Value = Props["value"]

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)"

const baseProps: Props = {
    value: "system",
    onChange: () => {},
    label: "Movimento reduzido"
}

const renderToggle = (props: Partial<Props> = {}) => render(<MotionToggle {...baseProps} {...props} />)

const button = () => screen.getByRole("button", { name: "Movimento reduzido" })

describe("MotionToggle", () => {
    let matchMedia: MatchMediaMock

    beforeEach(() => {
        matchMedia = installMatchMedia({ [REDUCED_QUERY]: false })
        document.documentElement.removeAttribute("data-motion")
    })

    afterEach(() => {
        matchMedia.restore()
        document.documentElement.removeAttribute("data-motion")
    })

    it("tem o nome recebido e é do tipo botão", () => {
        renderToggle()

        expect(button().getAttribute("type")).toBe("button")
    })

    it("com movimento reduzido escolhido aparece pressionado", () => {
        renderToggle({ value: "reduced" })

        expect(button().getAttribute("aria-pressed")).toBe("true")
    })

    it("com movimento normal escolhido aparece não pressionado", () => {
        renderToggle({ value: "full" })

        expect(button().getAttribute("aria-pressed")).toBe("false")
    })

    it("sem escolha e com o sistema sem pedir movimento reduzido, aparece não pressionado", () => {
        renderToggle({ value: "system" })

        expect(button().getAttribute("aria-pressed")).toBe("false")
    })

    it("sem escolha e com o sistema pedindo movimento reduzido, aparece pressionado", () => {
        matchMedia.setMatches(REDUCED_QUERY, true)
        renderToggle({ value: "system" })

        expect(button().getAttribute("aria-pressed")).toBe("true")
    })

    it("com movimento normal escolhido e o sistema pedindo reduzido, aparece não pressionado", () => {
        matchMedia.setMatches(REDUCED_QUERY, true)
        renderToggle({ value: "full" })

        expect(button().getAttribute("aria-pressed")).toBe("false")
    })

    it("acompanha a troca de preferência do sistema sem escrever na raiz", () => {
        renderToggle({ value: "system" })

        act(() => matchMedia.setMatches(REDUCED_QUERY, true))
        expect(button().getAttribute("aria-pressed")).toBe("true")

        act(() => matchMedia.setMatches(REDUCED_QUERY, false))
        expect(button().getAttribute("aria-pressed")).toBe("false")
        expect(document.documentElement.hasAttribute("data-motion")).toBe(false)
    })

    it("o nome não muda com o estado", () => {
        const { rerender } = renderToggle({ value: "full" })
        rerender(<MotionToggle {...baseProps} value="reduced" />)

        expect(button().getAttribute("aria-label") ?? button().textContent).toBe("Movimento reduzido")
    })

    it("acionar quando não pressionado escolhe reduzido, aplica na raiz e avisa uma vez", () => {
        const onChange = vi.fn()
        renderToggle({ value: "system", onChange })

        fireEvent.click(button())

        expect(document.documentElement.getAttribute("data-motion")).toBe("reduced")
        expect(onChange).toHaveBeenCalledTimes(1)
        expect(onChange).toHaveBeenCalledWith("reduced")
    })

    it("acionar quando pressionado e o sistema não pede reduzido escolhe sistema e tira o atributo", () => {
        document.documentElement.setAttribute("data-motion", "reduced")
        const onChange = vi.fn()
        renderToggle({ value: "reduced", onChange })

        fireEvent.click(button())

        expect(document.documentElement.hasAttribute("data-motion")).toBe(false)
        expect(onChange).toHaveBeenCalledWith("system")
    })

    it("acionar quando pressionado pelo sistema escolhe movimento normal, que vence o sistema", () => {
        matchMedia.setMatches(REDUCED_QUERY, true)
        const onChange = vi.fn()
        renderToggle({ value: "system", onChange })

        fireEvent.click(button())

        expect(document.documentElement.getAttribute("data-motion")).toBe("full")
        expect(onChange).toHaveBeenCalledWith("full")
    })

    it("acionar com reduzido escolhido e o sistema pedindo reduzido escolhe movimento normal", () => {
        matchMedia.setMatches(REDUCED_QUERY, true)
        const onChange = vi.fn()
        renderToggle({ value: "reduced", onChange })

        fireEvent.click(button())

        expect(onChange).toHaveBeenCalledWith("full")
    })

    it("acionar com movimento normal escolhido escolhe reduzido", () => {
        const onChange = vi.fn()
        renderToggle({ value: "full", onChange })

        fireEvent.click(button())

        expect(onChange).toHaveBeenCalledWith("reduced")
    })

    it("Enter e Espaço não têm a ação nativa do botão cancelada", () => {
        renderToggle()

        expect(fireEvent.keyDown(button(), { key: "Enter" })).toBe(true)
        expect(fireEvent.keyDown(button(), { key: " " })).toBe(true)
    })

    it("ao aparecer não escreve na raiz, mesmo com o valor diferente do atributo", () => {
        document.documentElement.setAttribute("data-motion", "reduced")

        renderToggle({ value: "full" })

        expect(document.documentElement.getAttribute("data-motion")).toBe("reduced")
    })

    it("quando o valor recebido muda depois de aparecer, aplica o novo valor na raiz", () => {
        const { rerender } = renderToggle({ value: "full" })

        rerender(<MotionToggle {...baseProps} value="reduced" />)
        expect(document.documentElement.getAttribute("data-motion")).toBe("reduced")

        rerender(<MotionToggle {...baseProps} value="system" />)
        expect(document.documentElement.hasAttribute("data-motion")).toBe(false)
    })

    it("no formato só ícone não tem texto visível e o nome é acessível", () => {
        renderToggle({ variant: "icon" })

        expect(button().textContent).toBe("")
        expect(button().querySelector("svg")).not.toBeNull()
        expect(button().getAttribute("aria-label")).toBe("Movimento reduzido")
    })

    it("o formato padrão é só ícone", () => {
        renderToggle()

        expect(button().textContent).toBe("")
    })

    it("no formato com texto mostra o ícone e o nome", () => {
        renderToggle({ variant: "labeled" })

        expect(button().textContent).toBe("Movimento reduzido")
        expect(button().querySelector("svg")).not.toBeNull()
    })

    it("repassa a referência do botão", () => {
        const ref = createRef<HTMLButtonElement>()
        renderToggle({ ref })

        expect(ref.current).toBe(button())
    })

    it("recusa a falta de propriedades obrigatórias e valor fora da lista pela checagem de tipos", () => {
        expectTypeOf<Omit<Props, "value">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "onChange">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "label">>().not.toExtend<Props>()
        expectTypeOf<Value>().toEqualTypeOf<"reduced" | "full" | "system">()
        expectTypeOf<Props["onChange"]>().toEqualTypeOf<(value: Value) => void>()
    })

    it("não tem violação de acessibilidade nos dois formatos, pressionado e não pressionado", async () => {
        const values: Value[] = ["reduced", "full"]
        for (const value of values) {
            for (const variant of ["icon", "labeled"] as const) {
                const { container, unmount } = renderToggle({ value, variant })
                expect(await runAxe(container)).toEqual([])
                unmount()
            }
        }
    })

    it("desenhado no servidor e ativado com o sistema pedindo reduzido não dá aviso e fica pressionado", async () => {
        matchMedia.setMatches(REDUCED_QUERY, true)
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
        const container = document.createElement("div")
        document.body.appendChild(container)
        container.innerHTML = renderToString(<MotionToggle {...baseProps} variant="labeled" />)

        await act(async () => {
            hydrateRoot(container, <MotionToggle {...baseProps} variant="labeled" />)
        })

        expect(consoleError).not.toHaveBeenCalled()
        expect(button().getAttribute("aria-pressed")).toBe("true")
        consoleError.mockRestore()
        container.remove()
    })
})
