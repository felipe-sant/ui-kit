import type { ComponentProps } from "react"
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Skeleton from "../Skeleton.tsx"
import runAxe from "../../testing/runAxe.ts"

const shapes: NonNullable<ComponentProps<typeof Skeleton>["shape"]>[] = ["line", "title", "media", "photo", "card", "fill"]
const widths: NonNullable<ComponentProps<typeof Skeleton>["width"]>[] = ["full", "medium", "short"]

describe("Skeleton", () => {
    it("é uma linha de largura total, escondida do leitor de tela e sem região de status", () => {
        const { container } = render(<Skeleton />)
        const skeleton = container.querySelector(".uk-skeleton")

        expect(skeleton?.classList.contains("uk-skeleton--line")).toBe(true)
        expect(skeleton?.classList.contains("uk-skeleton--full")).toBe(true)
        expect(skeleton?.getAttribute("aria-hidden")).toBe("true")
        expect(screen.queryByRole("status")).toBeNull()
    })

    it.each(shapes)("aplica a classe da forma %s", (shape) => {
        const { container } = render(<Skeleton shape={shape} />)

        expect(container.querySelector(".uk-skeleton")?.classList.contains(`uk-skeleton--${shape}`)).toBe(true)
    })

    it.each(widths)("aplica a classe da largura %s", (width) => {
        const { container } = render(<Skeleton width={width} />)

        expect(container.querySelector(".uk-skeleton")?.classList.contains(`uk-skeleton--${width}`)).toBe(true)
    })

    it("anuncia o texto de aviso numa região de status lida só pelo leitor de tela", () => {
        render(<Skeleton announceLabel="Carregando projetos" />)
        const status = screen.getByRole("status")

        expect(status.textContent).toBe("Carregando projetos")
        expect(status.classList.contains("uk-visually-hidden")).toBe(true)
    })

    it("não cria região de status quando o aviso é vazio", () => {
        render(<Skeleton announceLabel="" />)

        expect(screen.queryByRole("status")).toBeNull()
    })

    it.each(["  ", "\t\n ", "\n"])("não cria região de status quando o aviso é só espaços em branco", (label) => {
        const { container } = render(<Skeleton announceLabel={label} />)

        expect(screen.queryByRole("status")).toBeNull()
        expect(container.querySelector(".uk-visually-hidden")).toBeNull()
    })

    it("aviso com texto e espaços ao redor cria a região de status com o texto como veio", () => {
        render(<Skeleton announceLabel="  Carregando  " />)

        expect(screen.getByRole("status").textContent).toBe("  Carregando  ")
    })

    it("não traz nenhum texto além do aviso recebido", () => {
        const { container, rerender } = render(<Skeleton />)

        expect(container.textContent).toBe("")

        rerender(<Skeleton announceLabel="Carregando" />)

        expect(container.textContent).toBe("Carregando")
    })

    it("não tem violações de acessibilidade com e sem aviso", async () => {
        const { container } = render(
            <>
                <Skeleton />
                <Skeleton shape="card" width="medium" announceLabel="Carregando" />
            </>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
