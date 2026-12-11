import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import SkipLink from "../SkipLink.tsx"
import runAxe from "../../testing/runAxe.ts"

describe("SkipLink", () => {
    it("é um link para o elemento do destino, com o texto recebido como nome", () => {
        render(<SkipLink targetId="conteudo">Pular para o conteúdo</SkipLink>)
        const link = screen.getByRole("link", { name: "Pular para o conteúdo" })

        expect(link.getAttribute("href")).toBe("#conteudo")
        expect(link.classList.contains("uk-skip-link")).toBe(true)
    })

    it("não acrescenta nenhum texto além do recebido", () => {
        const { container } = render(<SkipLink targetId="conteudo">Skip</SkipLink>)

        expect(container.textContent).toBe("Skip")
    })

    it("recebe foco pelo teclado", () => {
        render(<SkipLink targetId="conteudo">Pular</SkipLink>)
        const link = screen.getByRole("link", { name: "Pular" })

        link.focus()

        expect(document.activeElement).toBe(link)
    })

    it("desligado, fica marcado como inerte para o foco e o leitor de tela", () => {
        render(
            <SkipLink targetId="conteudo" inert>
                Pular
            </SkipLink>
        )
        const link = screen.getByText("Pular")

        expect(link.hasAttribute("inert")).toBe(true)
    })

    it("sem pedir para desligar, não fica inerte", () => {
        render(<SkipLink targetId="conteudo">Pular</SkipLink>)

        expect(screen.getByRole("link", { name: "Pular" }).hasAttribute("inert")).toBe(false)
    })

    it.each(["", "   "])("com o texto %j renderiza sem defesa e a verificação acusa o link sem nome", async (text) => {
        const { container } = render(<SkipLink targetId="conteudo">{text}</SkipLink>)

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("link-name"))).toBe(true)
    })

    it("recusa, pela checagem de tipos, a falta do texto ou do destino", () => {
        type Props = ComponentProps<typeof SkipLink>

        expectTypeOf<{ targetId: string }>().not.toExtend<Props>()
        expectTypeOf<{ children: string }>().not.toExtend<Props>()
        expectTypeOf<{ targetId: string; children: string }>().toExtend<Props>()
    })

    it("passa na verificação de acessibilidade", async () => {
        const { container } = render(
            <>
                <SkipLink targetId="conteudo">Pular para o conteúdo</SkipLink>
                <main id="conteudo">Conteúdo</main>
            </>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
