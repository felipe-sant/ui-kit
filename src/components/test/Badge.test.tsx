import { describe, it, expect, expectTypeOf } from "vitest"
import type { ComponentProps } from "react"
import { render, screen } from "@testing-library/react"
import Badge from "../Badge.tsx"
import runAxe from "../../testing/runAxe.ts"

describe("Badge", () => {
    it("usa o tom de sucesso por padrão e mostra o rótulo", () => {
        const { container } = render(<Badge label="Disponível" />)
        const badge = container.querySelector(".uk-badge")

        expect(badge).toBeTruthy()
        expect(badge?.classList.contains("uk-badge--warning")).toBe(false)
        expect(badge?.classList.contains("uk-badge--danger")).toBe(false)
        expect(screen.getByText("Disponível")).toBeTruthy()
    })

    it("usa o tom de aviso quando pedido", () => {
        const { container } = render(<Badge label="Atenção" tone="warning" />)

        expect(container.querySelector(".uk-badge")?.classList.contains("uk-badge--warning")).toBe(true)
    })

    it("usa o tom de perigo quando pedido", () => {
        const { container } = render(<Badge label="Erro" tone="danger" />)

        expect(container.querySelector(".uk-badge")?.classList.contains("uk-badge--danger")).toBe(true)
    })

    it("mostra um ponto escondido do leitor de tela antes do rótulo", () => {
        const { container } = render(<Badge label="Disponível" />)
        const dot = container.querySelector(".uk-badge__dot")

        expect(dot?.getAttribute("aria-hidden")).toBe("true")
        expect(dot?.nextSibling?.textContent).toBe("Disponível")
    })

    it("não traz nenhum texto além do rótulo recebido", () => {
        const { container } = render(<Badge label="Disponível" />)

        expect(container.textContent).toBe("Disponível")
    })

    it("renderiza com rótulo vazio, sem se defender", () => {
        const { container } = render(<Badge label="" />)

        expect(container.querySelector(".uk-badge")).toBeTruthy()
        expect(container.textContent).toBe("")
    })

    it.each(["  ", "\t\n ", "\n"])("renderiza com rótulo só de espaços em branco como com rótulo vazio", (label) => {
        const { container } = render(<Badge label={label} />)

        expect(container.querySelector(".uk-badge")).toBeTruthy()
        expect(container.querySelector(".uk-badge__dot")).toBeTruthy()
        expect(container.textContent?.trim()).toBe("")
    })

    it("rótulo com texto e espaços ao redor aparece com o ponto e o texto como veio", () => {
        const { container } = render(<Badge label="  Disponível  " />)

        expect(container.querySelector(".uk-badge__dot")).toBeTruthy()
        expect(container.textContent).toBe("  Disponível  ")
    })

    it("recusa tom fora dos três e Badge sem rótulo", () => {
        type BadgeProps = ComponentProps<typeof Badge>

        expectTypeOf<{ label: string; tone: "info" }>().not.toExtend<BadgeProps>()
        expectTypeOf<{ label: string; tone: "danger" }>().toExtend<BadgeProps>()
        expectTypeOf<{ tone: "warning" }>().not.toExtend<BadgeProps>()
        expectTypeOf<{}>().not.toExtend<BadgeProps>()
    })

    it("não tem violações de acessibilidade nos três tons", async () => {
        const { container } = render(
            <>
                <Badge label="Disponível" />
                <Badge label="Atenção" tone="warning" />
                <Badge label="Erro" tone="danger" />
            </>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
