import type { ComponentProps } from "react"
import { afterEach, beforeEach, describe, it, expect, expectTypeOf, vi } from "vitest"
import { act, fireEvent, render, screen } from "@testing-library/react"
import CopyButton from "../CopyButton.tsx"
import Icon from "../Icon.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof CopyButton>

const FEEDBACK_MILLISECONDS = 2200

const drawingOf = (name: ComponentProps<typeof Icon>["name"]): string | undefined =>
    render(<Icon name={name} />).container.querySelector("svg")?.innerHTML

const setClipboard = (clipboard: unknown) => {
    Object.defineProperty(navigator, "clipboard", { value: clipboard, configurable: true })
}

const renderButton = (props: Partial<Props> = {}) =>
    render(<CopyButton text="oi@exemplo.com" successLabel="Copiado" failureLabel="Falhou" children="Copiar e-mail" {...props} />)

const click = async () => {
    await act(async () => {
        fireEvent.click(screen.getByRole("button"))
    })
}

const advance = async (milliseconds: number) => {
    await act(async () => {
        await vi.advanceTimersByTimeAsync(milliseconds)
    })
}

describe("CopyButton", () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
        Reflect.deleteProperty(navigator, "clipboard")
    })

    it("começa com o texto inicial, o ícone de copiar e a região de status vazia", () => {
        setClipboard({ writeText: vi.fn() })
        const { container } = renderButton()

        expect(screen.getByRole("button", { name: "Copiar e-mail" }).classList.contains("uk-button--secondary")).toBe(true)
        expect(container.querySelectorAll("svg")).toHaveLength(1)
        expect(screen.getByRole("status").textContent).toBe("")
    })

    it("reserva a largura dos três textos: mostra os três no mesmo lugar e esconde dois do leitor de tela", async () => {
        setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) })
        const { container } = renderButton()
        const labels = () => [...container.querySelectorAll(".uk-copy-button__label")]

        expect(labels().map((label) => label.textContent)).toEqual(["Copiar e-mail", "Copiado", "Falhou"])
        expect(labels().map((label) => label.getAttribute("aria-hidden"))).toEqual([null, "true", "true"])

        await click()

        expect(labels().map((label) => label.getAttribute("aria-hidden"))).toEqual(["true", null, "true"])
    })

    it("copia o texto exato ao acionar e mostra e anuncia o texto de sucesso", async () => {
        const writeText = vi.fn().mockResolvedValue(undefined)
        setClipboard({ writeText })
        renderButton()

        await click()

        expect(writeText).toHaveBeenCalledExactlyOnceWith("oi@exemplo.com")
        expect(screen.getByRole("button", { name: "Copiado" })).toBeTruthy()
        expect(screen.getByRole("status").textContent).toBe("Copiado")
    })

    it("no sucesso troca o ícone e marca o botão como sucesso", async () => {
        setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) })
        const { container } = renderButton()
        expect(container.querySelector("svg")?.innerHTML).toBe(drawingOf("copy"))

        await click()

        expect(container.querySelector("svg")?.innerHTML).toBe(drawingOf("check"))
        expect(screen.getByRole("button").classList.contains("uk-copy-button--success")).toBe(true)
    })

    it("quando o navegador recusa a cópia, mostra e anuncia a falha sem erro", async () => {
        setClipboard({ writeText: vi.fn().mockRejectedValue(new Error("negado")) })
        const { container } = renderButton()

        await click()

        expect(screen.getByRole("button", { name: "Falhou" })).toBeTruthy()
        expect(screen.getByRole("status").textContent).toBe("Falhou")
        expect(container.querySelector("svg")?.innerHTML).toBe(drawingOf("alert"))
        expect(screen.getByRole("button").classList.contains("uk-copy-button--failure")).toBe(true)
        expect(screen.getByRole("button").classList.contains("uk-copy-button--success")).toBe(false)
    })

    it("quando o navegador não oferece a área de transferência, o resultado é a falha", async () => {
        renderButton()

        await click()

        expect(screen.getByRole("button", { name: "Falhou" })).toBeTruthy()
        expect(screen.getByRole("status").textContent).toBe("Falhou")
    })

    it("quando a cópia lança erro na hora, o resultado é a falha", async () => {
        setClipboard({
            writeText: () => {
                throw new Error("bloqueado")
            }
        })
        renderButton()

        await click()

        expect(screen.getByRole("button", { name: "Falhou" })).toBeTruthy()
    })

    it("volta ao texto inicial e esvazia o anúncio depois de 2,2 segundos", async () => {
        setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) })
        renderButton()
        await click()

        await advance(FEEDBACK_MILLISECONDS - 1)
        expect(screen.getByRole("button", { name: "Copiado" })).toBeTruthy()

        await advance(1)
        expect(screen.getByRole("button", { name: "Copiar e-mail" })).toBeTruthy()
        expect(screen.getByRole("status").textContent).toBe("")
    })

    it("a falha também volta ao texto inicial depois de 2,2 segundos", async () => {
        renderButton()
        await click()

        await advance(FEEDBACK_MILLISECONDS)

        expect(screen.getByRole("button", { name: "Copiar e-mail" })).toBeTruthy()
    })

    it("acionar de novo copia de novo e conta os 2,2 segundos a partir do novo acionamento", async () => {
        const writeText = vi.fn().mockResolvedValue(undefined)
        setClipboard({ writeText })
        renderButton()
        await click()
        await advance(1500)

        await click()
        await advance(1500)

        expect(writeText).toHaveBeenCalledTimes(2)
        expect(screen.getByRole("button", { name: "Copiado" })).toBeTruthy()

        await advance(700)
        expect(screen.getByRole("button", { name: "Copiar e-mail" })).toBeTruthy()
    })

    it("sair da tela antes do fim não deixa contagem pendente nem atualiza nada", async () => {
        setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) })
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {})
        const { unmount } = renderButton()
        await click()

        unmount()
        await advance(FEEDBACK_MILLISECONDS)

        expect(vi.getTimerCount()).toBe(0)
        expect(consoleError).not.toHaveBeenCalled()
        consoleError.mockRestore()
    })

    it("sair da tela antes de a cópia terminar não começa contagem nenhuma", async () => {
        let finishCopy: () => void = () => {}
        setClipboard({ writeText: () => new Promise<void>((resolve) => (finishCopy = resolve)) })
        const { unmount } = renderButton()
        await click()

        unmount()
        await act(async () => {
            finishCopy()
        })

        expect(vi.getTimerCount()).toBe(0)
    })

    it("com texto a copiar vazio, copia o vazio", async () => {
        const writeText = vi.fn().mockResolvedValue(undefined)
        setClipboard({ writeText })
        renderButton({ text: "" })

        await click()

        expect(writeText).toHaveBeenCalledExactlyOnceWith("")
    })

    it("chama também o clique recebido e repassa os atributos do botão", async () => {
        setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) })
        const onClick = vi.fn()
        renderButton({ onClick, id: "copiar", className: "extra" })

        await click()

        expect(onClick).toHaveBeenCalledOnce()
        expect(screen.getByRole("button").id).toBe("copiar")
        expect(screen.getByRole("button").classList.contains("extra")).toBe(true)
    })

    it("recebe foco pelo teclado e é um botão nativo", () => {
        renderButton()
        const button = screen.getByRole("button")

        button.focus()

        expect(button.tagName).toBe("BUTTON")
        expect(document.activeElement).toBe(button)
    })

    it("não mostra texto além dos recebidos", async () => {
        setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) })
        const { container } = renderButton()
        expect(container.textContent).toBe("Copiar e-mailCopiadoFalhou")

        await click()

        expect(container.textContent).toBe("Copiar e-mailCopiadoFalhouCopiado")
    })

    it.each(["", "   "])("com o rótulo %j renderiza sem defesa e a verificação acusa o botão sem nome", async (label) => {
        vi.useRealTimers()
        const { container } = renderButton({ children: label })

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
    })

    it("recusa, pela checagem de tipos, a falta de qualquer um dos textos", () => {
        expectTypeOf<{ successLabel: string; failureLabel: string; children: string }>().not.toExtend<Props>()
        expectTypeOf<{ text: string; failureLabel: string; children: string }>().not.toExtend<Props>()
        expectTypeOf<{ text: string; successLabel: string; children: string }>().not.toExtend<Props>()
        expectTypeOf<{ text: string; successLabel: string; failureLabel: string }>().not.toExtend<Props>()
        expectTypeOf<{ text: string; successLabel: string; failureLabel: string; children: string }>().toExtend<Props>()
    })

    it("passa na verificação de acessibilidade no estado inicial, no sucesso e na falha", async () => {
        setClipboard({ writeText: vi.fn().mockResolvedValue(undefined) })
        const { container, rerender } = renderButton()
        expect(await runAxeWithRealTimers(container)).toEqual([])

        await click()
        expect(await runAxeWithRealTimers(container)).toEqual([])

        setClipboard(undefined)
        rerender(
            <CopyButton text="x" successLabel="Copiado" failureLabel="Falhou">
                Copiar e-mail
            </CopyButton>
        )
        await advance(FEEDBACK_MILLISECONDS)
        await click()
        expect(screen.getByRole("button", { name: "Falhou" })).toBeTruthy()
        expect(await runAxeWithRealTimers(container)).toEqual([])
    })
})

async function runAxeWithRealTimers(container: Element): Promise<string[]> {
    vi.useRealTimers()
    try {
        return await runAxe(container)
    } finally {
        vi.useFakeTimers()
    }
}
