import { createRef } from "react"
import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import LoadError from "../LoadError.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof LoadError>

const ALERT_ICON_SIZE = 24

const renderError = (props: Partial<Props> = {}) =>
    render(<LoadError title="Não foi possível carregar" retryLabel="Tentar de novo" onRetry={vi.fn()} {...props} />)

describe("LoadError", () => {
    it("mostra o título, a descrição e um botão com o texto recebido", () => {
        renderError({ description: "Verifique a conexão" })

        expect(screen.getByText("Não foi possível carregar")).toBeTruthy()
        expect(screen.getByText("Verifique a conexão")).toBeTruthy()
        expect(screen.getByRole("button", { name: "Tentar de novo" })).toBeTruthy()
    })

    it("mostra o ícone de alerta com 24 pixels escondido do leitor de tela", () => {
        const { container } = renderError()
        const icon = container.querySelector("svg")

        expect(icon?.getAttribute("width")).toBe(String(ALERT_ICON_SIZE))
        expect(icon?.getAttribute("height")).toBe(String(ALERT_ICON_SIZE))
        expect(icon?.getAttribute("aria-hidden")).toBe("true")
    })

    it("acionar o botão chama a ação de nova tentativa", () => {
        const onRetry = vi.fn()
        renderError({ onRetry })

        fireEvent.click(screen.getByRole("button"))

        expect(onRetry).toHaveBeenCalledOnce()
    })

    it("chama a ação uma vez por clique", () => {
        const onRetry = vi.fn()
        renderError({ onRetry })

        fireEvent.click(screen.getByRole("button"))
        fireEvent.click(screen.getByRole("button"))

        expect(onRetry).toHaveBeenCalledTimes(2)
    })

    it("o botão é nativo e recebe foco, então Enter e Espaço o acionam pelo navegador", () => {
        renderError()
        const button = screen.getByRole("button")

        button.focus()

        expect(button.tagName).toBe("BUTTON")
        expect(button.getAttribute("type")).toBe("button")
        expect(document.activeElement).toBe(button)
    })

    it.each([undefined, "", "  ", "\t\n "])("sem descrição quando ela é %j, mostra só o título e o botão", (description) => {
        const { container } = renderError({ description })

        expect(container.querySelector(".uk-load-error__description")).toBeNull()
        expect(container.textContent).toBe("Não foi possível carregarTentar de novo")
    })

    it("descrição com conteúdo e espaços ao redor aparece como veio", () => {
        const { container } = renderError({ description: "  Tente depois  " })

        expect(container.querySelector(".uk-load-error__description")?.textContent).toBe("  Tente depois  ")
    })

    it("não escreve nenhum texto próprio: só aparece o que foi passado", () => {
        const { container } = renderError({ description: "Detalhe" })

        expect(container.textContent).toBe("Não foi possível carregarDetalheTentar de novo")
    })

    it("tem o papel de alerta por padrão e nenhum com announce desligado", () => {
        const { rerender } = renderError()

        expect(screen.getByRole("alert")).toBeTruthy()

        rerender(<LoadError title="Falhou" retryLabel="Tentar" onRetry={vi.fn()} announce={false} />)

        expect(screen.queryByRole("alert")).toBeNull()
    })

    it("põe o identificador, a referência e a classe extra no contêiner e mantém a classe do kit", () => {
        const ref = createRef<HTMLDivElement>()
        const { container } = renderError({ id: "erro-projetos", ref, className: "extra" })
        const root = container.firstElementChild

        expect(root?.id).toBe("erro-projetos")
        expect(ref.current).toBe(root)
        expect(root?.classList.contains("uk-load-error")).toBe(true)
        expect(root?.classList.contains("extra")).toBe(true)
    })

    it("o contêiner recebe foco por código e fica fora da ordem do Tab", () => {
        const ref = createRef<HTMLDivElement>()
        renderError({ ref })

        expect(ref.current?.getAttribute("tabindex")).toBe("-1")

        ref.current?.focus()

        expect(document.activeElement).toBe(ref.current)
    })

    it("com o texto do botão vazio renderiza sem defesa e a verificação acusa botão sem nome", async () => {
        const { container } = renderError({ retryLabel: "  " })

        expect(await runAxe(container)).toContain("button-name: Buttons must have discernible text")
    })

    it("recusa título, texto do botão ou ação faltando pela checagem de tipos", () => {
        const complete = { title: "Falhou", retryLabel: "Tentar", onRetry: () => {} }

        expectTypeOf(complete).toExtend<Props>()
        const requiredProps: (keyof Props)[] = ["title", "retryLabel", "onRetry"]
        for (const missing of requiredProps) {
            expectTypeOf<Omit<typeof complete, typeof missing>>().not.toExtend<Props>()
        }
    })

    it("não tem violação de acessibilidade com e sem descrição", async () => {
        const { container, rerender } = renderError({ description: "Detalhe" })
        expect(await runAxe(container)).toEqual([])

        rerender(<LoadError title="Falhou" retryLabel="Tentar" onRetry={vi.fn()} />)
        expect(await runAxe(container)).toEqual([])

        rerender(<LoadError title="Falhou" retryLabel="Tentar" onRetry={vi.fn()} announce={false} />)
        expect(await runAxe(container)).toEqual([])
    })
})
