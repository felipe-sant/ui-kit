import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Chip from "../Chip.tsx"
import runAxe from "../../testing/runAxe.ts"

describe("Chip", () => {
    it("mostra o conteúdo recebido", () => {
        render(<Chip>TypeScript</Chip>)

        expect(screen.getByText("TypeScript")).toBeTruthy()
    })

    it("usa a fonte mono por padrão", () => {
        render(<Chip>TypeScript</Chip>)
        const chip = screen.getByText("TypeScript")

        expect(chip.classList.contains("uk-chip")).toBe(true)
        expect(chip.classList.contains("uk-chip--body")).toBe(false)
    })

    it("usa a fonte do corpo quando pedido", () => {
        render(<Chip font="body">Certificado</Chip>)
        const chip = screen.getByText("Certificado")

        expect(chip.classList.contains("uk-chip")).toBe(true)
        expect(chip.classList.contains("uk-chip--body")).toBe(true)
    })

    it("não recebe foco e não tem papel de controle", () => {
        render(<Chip>TypeScript</Chip>)
        const chip = screen.getByText("TypeScript")

        expect(chip.hasAttribute("tabindex")).toBe(false)
        expect(chip.hasAttribute("role")).toBe(false)
        expect(chip.tabIndex).toBe(-1)
    })

    it("renderiza com conteúdo vazio, sem se defender", () => {
        const { container } = render(<Chip>{""}</Chip>)
        const chip = container.querySelector(".uk-chip")

        expect(chip).toBeTruthy()
        expect(chip?.textContent).toBe("")
    })

    it("não traz nenhum texto além do recebido", () => {
        const { container } = render(<Chip>TypeScript</Chip>)

        expect(container.textContent).toBe("TypeScript")
    })

    it("não tem violações de acessibilidade numa lista de chips", async () => {
        const { container } = render(
            <ul>
                <li>
                    <Chip>React</Chip>
                </li>
                <li>
                    <Chip font="body">Curso</Chip>
                </li>
            </ul>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
