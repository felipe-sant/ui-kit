import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import SkeletonSwap from "../SkeletonSwap.tsx"
import Skeleton from "../Skeleton.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof SkeletonSwap>

const renderSwap = (status: Props["status"], loadingLabel?: string) => (
    <SkeletonSwap
        status={status}
        skeleton={<span data-testid="esqueleto">Esqueleto</span>}
        error={<p data-testid="erro">Erro</p>}
        loadingLabel={loadingLabel}
    >
        <p data-testid="dados">Dados</p>
    </SkeletonSwap>
)

const present = () => ({
    skeleton: screen.queryByTestId("esqueleto") !== null,
    error: screen.queryByTestId("erro") !== null,
    data: screen.queryByTestId("dados") !== null
})

describe("SkeletonSwap", () => {
    it("carregando, mostra só o esqueleto", () => {
        render(renderSwap("loading"))

        expect(present()).toEqual({ skeleton: true, error: false, data: false })
    })

    it("com erro, mostra só o conteúdo de erro", () => {
        render(renderSwap("error"))

        expect(present()).toEqual({ skeleton: false, error: true, data: false })
    })

    it("com dados, mostra só os dados", () => {
        render(renderSwap("ready"))

        expect(present()).toEqual({ skeleton: false, error: false, data: true })
    })

    it("ao passar de carregando para dados, o esqueleto sai e os dados ocupam o lugar dele", () => {
        const { container, rerender } = render(renderSwap("loading"))
        const slot = container.firstElementChild

        rerender(renderSwap("ready"))

        expect(present()).toEqual({ skeleton: false, error: false, data: true })
        expect(container.childElementCount).toBe(1)
        expect(container.firstElementChild?.textContent).toBe("Dados")
        expect(slot?.isConnected).toBe(false)
    })

    it("ao passar de carregando para erro, o esqueleto sai e só o erro fica", () => {
        const { rerender } = render(renderSwap("loading"))

        rerender(renderSwap("error"))

        expect(present()).toEqual({ skeleton: false, error: true, data: false })
    })

    it("voltar a carregar mostra o esqueleto de novo", () => {
        const { rerender } = render(renderSwap("ready"))

        rerender(renderSwap("loading"))

        expect(present()).toEqual({ skeleton: true, error: false, data: false })

        rerender(renderSwap("error"))
        rerender(renderSwap("loading"))

        expect(present()).toEqual({ skeleton: true, error: false, data: false })
    })

    it("marca o estado atual por classe para o visual da troca", () => {
        const { container, rerender } = render(renderSwap("loading"))

        expect(container.firstElementChild?.classList.contains("uk-skeleton-swap--loading")).toBe(true)

        rerender(renderSwap("error"))

        expect(container.firstElementChild?.classList.contains("uk-skeleton-swap--error")).toBe(true)

        rerender(renderSwap("ready"))

        expect(container.firstElementChild?.classList.contains("uk-skeleton-swap--ready")).toBe(true)
    })

    it("carregando com texto, avisa o leitor de tela numa região de status só dele", () => {
        render(renderSwap("loading", "Carregando projetos"))
        const status = screen.getByRole("status")

        expect(status.textContent).toBe("Carregando projetos")
        expect(status.classList.contains("uk-visually-hidden")).toBe(true)
    })

    it.each([undefined, "", "  ", "\t\n "])("texto de carregamento %j não cria aviso", (label) => {
        render(renderSwap("loading", label))

        expect(screen.queryByRole("status")).toBeNull()
    })

    it.each<Props["status"]>(["ready", "error"])("com o estado %s, não há aviso de carregamento", (status) => {
        const { rerender } = render(renderSwap("loading", "Carregando"))

        rerender(renderSwap(status, "Carregando"))

        expect(screen.queryByRole("status")).toBeNull()
    })

    it("não traz nenhum texto além do recebido", () => {
        const { container } = render(
            <SkeletonSwap status="ready" skeleton={null} error={null}>
                Só os dados
            </SkeletonSwap>
        )

        expect(container.textContent).toBe("Só os dados")
    })

    it("exige estado, esqueleto, erro e dados, e só aceita os três estados", () => {
        expectTypeOf<{ skeleton: "s"; error: "e"; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ status: "loading"; error: "e"; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ status: "loading"; skeleton: "s"; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ status: "loading"; skeleton: "s"; error: "e" }>().not.toExtend<Props>()
        expectTypeOf<{ status: "idle"; skeleton: "s"; error: "e"; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ status: "loading"; skeleton: "s"; error: "e"; children: "c" }>().toExtend<Props>()
        expectTypeOf<{ status: "ready"; skeleton: "s"; error: "e"; children: "c"; loadingLabel: "l" }>().toExtend<Props>()
    })

    it("não tem violação de acessibilidade nos três estados", async () => {
        const { container, rerender } = render(
            <SkeletonSwap status="loading" skeleton={<Skeleton />} error={<p role="alert">Erro</p>} loadingLabel="Carregando">
                <p>Dados</p>
            </SkeletonSwap>
        )

        expect(await runAxe(container)).toEqual([])

        rerender(
            <SkeletonSwap status="error" skeleton={<Skeleton />} error={<p role="alert">Erro</p>} loadingLabel="Carregando">
                <p>Dados</p>
            </SkeletonSwap>
        )

        expect(await runAxe(container)).toEqual([])

        rerender(
            <SkeletonSwap status="ready" skeleton={<Skeleton />} error={<p role="alert">Erro</p>} loadingLabel="Carregando">
                <p>Dados</p>
            </SkeletonSwap>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
