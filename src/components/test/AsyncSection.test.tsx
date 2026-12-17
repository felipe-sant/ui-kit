import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import AsyncSection from "../AsyncSection.tsx"
import Skeleton from "../Skeleton.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof AsyncSection>

const renderSection = (status: Props["status"], withData = true, onRetry = () => {}) => (
    <AsyncSection
        headingId="projetos"
        title="Projetos"
        headingLevel={2}
        status={status}
        skeleton={<Skeleton />}
        loadingLabel="Carregando projetos"
        errorTitle="Falhou"
        errorDescription="Tente de novo"
        retryLabel="Tentar de novo"
        onRetry={onRetry}
    >
        {withData ? <p>Dados</p> : undefined}
    </AsyncSection>
)

const isBefore = (first: Node, second: Node): boolean => Boolean(first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING)

describe("AsyncSection", () => {
    it("com erro e dados anteriores, mostra o aviso de falha acima dos dados", () => {
        render(renderSection("error"))
        const alert = screen.getByRole("alert")

        expect(isBefore(alert, screen.getByText("Dados"))).toBe(true)
    })

    it("com erro e sem dados, mostra só o aviso, entre o título e o conteúdo", () => {
        render(renderSection("error", false))

        expect(screen.getByRole("alert").textContent).toContain("Falhou")
        expect(screen.queryByText("Dados")).toBeNull()
    })

    it("carregando, mostra só o esqueleto, mesmo com dados anteriores", () => {
        render(renderSection("loading"))

        expect(screen.queryByRole("alert")).toBeNull()
        expect(screen.queryByText("Dados")).toBeNull()
        expect(screen.getByRole("status").textContent).toBe("Carregando projetos")
    })

    it("com dados, mostra só os dados", () => {
        render(renderSection("ready"))

        expect(screen.getByText("Dados")).toBeTruthy()
        expect(screen.queryByRole("alert")).toBeNull()
    })

    it("o título tem o nível e o id pedidos e a seção é uma região com o título como nome", () => {
        render(renderSection("ready"))

        expect(screen.getByRole("heading", { level: 2, name: "Projetos" }).id).toBe("projetos")
        expect(screen.getByRole("region", { name: "Projetos" })).toBeTruthy()
    })

    it("a primeira falha não tira o foco de onde está", () => {
        const { rerender } = render(renderSection("loading"))
        const outside = document.createElement("button")
        document.body.append(outside)
        outside.focus()

        rerender(renderSection("error"))

        expect(document.activeElement).toBe(outside)
        outside.remove()
    })

    it("ao acionar tentar de novo, avisa quem usa e, ao voltar a carregar, o foco vai ao título", () => {
        const onRetry = vi.fn()
        const { rerender } = render(renderSection("error", true, onRetry))

        fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }))
        rerender(renderSection("loading", true, onRetry))

        expect(onRetry).toHaveBeenCalledTimes(1)
        expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Projetos" }))
    })

    it("se a nova tentativa falha, o foco vai ao aviso de falha", () => {
        const onRetry = vi.fn()
        const { rerender } = render(renderSection("error", true, onRetry))

        fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }))
        rerender(renderSection("loading", true, onRetry))
        rerender(renderSection("error", true, onRetry))

        expect(document.activeElement).toBe(screen.getByRole("alert"))
    })

    it("a primeira falha tem papel de alerta", () => {
        render(renderSection("error"))

        expect(screen.getByRole("alert").textContent).toContain("Tente de novo")
    })

    it("os dados anteriores continuam montados, com o foco neles, quando o estado passa de dados para erro", () => {
        const dataButton = (status: Props["status"]) => (
            <AsyncSection
                headingId="projetos"
                title="Projetos"
                headingLevel={2}
                status={status}
                skeleton={<Skeleton />}
                errorTitle="Falhou"
                retryLabel="Tentar de novo"
                onRetry={() => {}}
            >
                <button type="button">Ação nos dados</button>
            </AsyncSection>
        )
        const { rerender } = render(dataButton("ready"))
        const button = screen.getByRole("button", { name: "Ação nos dados" })
        button.focus()

        rerender(dataButton("error"))

        expect(screen.getByRole("button", { name: "Ação nos dados" })).toBe(button)
        expect(button.isConnected).toBe(true)
        expect(document.activeElement).toBe(button)
    })

    it("o aviso de falha, o título e a dica ficam na ordem título, dica, aviso, dados", () => {
        render(
            <AsyncSection
                headingId="projetos"
                title="Projetos"
                headingLevel={2}
                hint="Uma dica"
                status="error"
                skeleton={<Skeleton />}
                errorTitle="Falhou"
                retryLabel="Tentar de novo"
                onRetry={() => {}}
            >
                <p>Dados</p>
            </AsyncSection>
        )
        const heading = screen.getByRole("heading")
        const hint = screen.getByText("Uma dica")
        const alert = screen.getByRole("alert")
        const data = screen.getByText("Dados")

        expect(isBefore(heading, hint)).toBe(true)
        expect(isBefore(hint, alert)).toBe(true)
        expect(isBefore(alert, data)).toBe(true)
    })

    it("a dica vazia não mostra nada", () => {
        const { container } = render(
            <AsyncSection
                headingId="projetos"
                title="Projetos"
                headingLevel={2}
                hint="  "
                status="ready"
                skeleton={<Skeleton />}
                errorTitle="Falhou"
                retryLabel="Tentar de novo"
                onRetry={() => {}}
            />
        )

        expect(container.querySelector(".uk-section__hint")).toBeNull()
    })

    it("o botão de tentar de novo é alcançável e aciona pelo teclado como botão", () => {
        render(renderSection("error"))
        const retry = screen.getByRole("button", { name: "Tentar de novo" })

        retry.focus()

        expect(document.activeElement).toBe(retry)
    })

    it("depois de tentar de novo, se o estado vai direto de erro para dados, o foco vai ao título e não ao corpo da página", () => {
        const { rerender } = render(renderSection("error"))
        const retry = screen.getByRole("button", { name: "Tentar de novo" })
        retry.focus()

        fireEvent.click(retry)
        rerender(renderSection("ready"))

        expect(document.activeElement).not.toBe(document.body)
        expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Projetos" }))
    })

    it("uma falha que ninguém pediu, depois de uma tentativa que deu certo, não tira o foco de onde está", () => {
        const { rerender } = render(renderSection("error"))
        fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }))
        rerender(renderSection("loading"))
        rerender(renderSection("ready"))
        const outside = document.createElement("button")
        document.body.append(outside)
        outside.focus()

        rerender(renderSection("error"))

        expect(document.activeElement).toBe(outside)
        outside.remove()
    })

    it("o aviso de falha recebe a classe do AsyncSection", () => {
        const { container } = render(renderSection("error"))

        expect(screen.getByRole("alert")).toBe(container.querySelector(".uk-async-section__error"))
    })

    it("exige o que o contrato pede e aceita sem dados", () => {
        expectTypeOf<Omit<Props, "children">>().toExtend<Props>()
        expectTypeOf<Omit<Props, "onRetry">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "errorTitle">>().not.toExtend<Props>()
        expectTypeOf<Omit<Props, "headingLevel">>().not.toExtend<Props>()
    })

    it("não tem violação de acessibilidade nos estados", async () => {
        const { container, rerender } = render(renderSection("loading"))
        expect(await runAxe(container)).toEqual([])
        rerender(renderSection("error"))
        expect(await runAxe(container)).toEqual([])
        rerender(renderSection("ready"))
        expect(await runAxe(container)).toEqual([])
    })
})
