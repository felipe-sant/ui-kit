import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import ChipsSkeleton from "../ChipsSkeleton.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof ChipsSkeleton>

const DEFAULT_CHIP_COUNT = 3
const MAX_CHIP_COUNT = 12

const chipsOf = (container: HTMLElement) => container.querySelectorAll(".uk-chips-skeleton > .uk-skeleton")

describe("ChipsSkeleton", () => {
    it("mostra 3 chips por padrão", () => {
        const { container } = render(<ChipsSkeleton />)

        expect(chipsOf(container)).toHaveLength(DEFAULT_CHIP_COUNT)
    })

    it.each([1, 2, 5, 11, 12])("mostra o número de chips recebido: %d", (count) => {
        const { container } = render(<ChipsSkeleton count={count} />)

        expect(chipsOf(container)).toHaveLength(count)
    })

    it.each([13, 50, 1000, Number.MAX_SAFE_INTEGER, Infinity])("mostra no máximo 12 chips quando recebe %d", (count) => {
        const { container } = render(<ChipsSkeleton count={count} />)

        expect(chipsOf(container)).toHaveLength(MAX_CHIP_COUNT)
    })

    it("zero não mostra nenhum chip e não gera erro", () => {
        const { container } = render(<ChipsSkeleton count={0} />)

        expect(chipsOf(container)).toHaveLength(0)
    })

    it.each([
        [2.9, 2],
        [0.5, 0],
        [12.9, 12]
    ])("arredonda a fração %d para baixo, resultando em %d chips", (count, expected) => {
        const { container } = render(<ChipsSkeleton count={count} />)

        expect(chipsOf(container)).toHaveLength(expected)
    })

    it.each([-1, -0.5, -100, -Infinity])("negativo %d vira zero", (count) => {
        const { container } = render(<ChipsSkeleton count={count} />)

        expect(chipsOf(container)).toHaveLength(0)
    })

    it("valor que não é número (NaN) vira o padrão de 3 chips", () => {
        const { container } = render(<ChipsSkeleton count={NaN} />)

        expect(chipsOf(container)).toHaveLength(DEFAULT_CHIP_COUNT)
    })

    it("todos os chips têm o mesmo desenho", () => {
        const { container } = render(<ChipsSkeleton count={5} />)
        const classes = new Set([...chipsOf(container)].map((chip) => chip.className))

        expect(classes.size).toBe(1)
    })

    it("esconde os chips do leitor de tela", () => {
        const { container } = render(<ChipsSkeleton count={4} />)

        for (const chip of chipsOf(container)) {
            expect(chip.getAttribute("aria-hidden")).toBe("true")
        }
    })

    it("sem texto de anúncio, não cria região de status e não mostra texto", () => {
        const { container } = render(<ChipsSkeleton />)

        expect(screen.queryByRole("status")).toBeNull()
        expect(container.textContent).toBe("")
    })

    it("anuncia o texto recebido numa região de status", () => {
        render(<ChipsSkeleton announceLabel="Carregando filtros" />)

        expect(screen.getByRole("status").textContent).toBe("Carregando filtros")
    })

    it("anuncia o texto mesmo sem chips", () => {
        render(<ChipsSkeleton count={0} announceLabel="Carregando filtros" />)

        expect(screen.getByRole("status").textContent).toBe("Carregando filtros")
    })

    it.each(["", "  ", "\t\n "])("texto de anúncio %j vale como ausente", (announceLabel) => {
        render(<ChipsSkeleton announceLabel={announceLabel} />)

        expect(screen.queryByRole("status")).toBeNull()
    })

    it("texto de anúncio com espaços ao redor aparece como veio", () => {
        render(<ChipsSkeleton announceLabel="  Carregando  " />)

        expect(screen.getByRole("status").textContent).toBe("  Carregando  ")
    })

    it("acrescenta a classe extra ao contêiner e mantém a do kit", () => {
        const { container } = render(<ChipsSkeleton className="extra" />)

        expect(container.firstElementChild?.classList.contains("uk-chips-skeleton")).toBe(true)
        expect(container.firstElementChild?.classList.contains("extra")).toBe(true)
    })

    it("aceita todas as propriedades como opcionais pela checagem de tipos", () => {
        expectTypeOf<{}>().toExtend<Props>()
        expectTypeOf<{ count: number; className: string; announceLabel: string }>().toExtend<Props>()
    })

    it("não tem violação de acessibilidade com e sem anúncio", async () => {
        const { container } = render(
            <>
                <ChipsSkeleton />
                <ChipsSkeleton count={0} announceLabel="Carregando" />
                <ChipsSkeleton count={12} announceLabel="Carregando" />
            </>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
