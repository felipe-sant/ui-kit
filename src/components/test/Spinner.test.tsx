import type { ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import Spinner from "../Spinner.tsx"
import type { IconSize } from "../../index.ts"
import runAxe from "../../testing/runAxe.ts"

const limitSizes: IconSize[] = [12, 24]

describe("Spinner", () => {
    it("sem rótulo é escondido do leitor de tela e mede 14 pixels", () => {
        const { container } = render(<Spinner />)
        const spinner = container.firstElementChild
        const icon = container.querySelector("svg")
        assert.isNotNull(spinner)
        assert.isNotNull(icon)

        expect(spinner.getAttribute("aria-hidden")).toBe("true")
        expect(spinner.getAttribute("role")).toBeNull()
        expect(icon.getAttribute("width")).toBe("14")
        expect(icon.getAttribute("height")).toBe("14")
    })

    it("com rótulo vira região de status e o texto é lido", () => {
        render(<Spinner label="Carregando projetos" />)

        const status = screen.getByRole("status")

        expect(status.textContent).toBe("Carregando projetos")
        expect(status.getAttribute("aria-hidden")).toBeNull()
    })

    it("o rótulo fica só para leitor de tela", () => {
        render(<Spinner label="Carregando projetos" />)

        expect(screen.getByText("Carregando projetos").classList.contains("uk-visually-hidden")).toBe(true)
    })

    it("rótulo vazio se comporta como sem rótulo, sem região de status", () => {
        const { container } = render(<Spinner label="" />)

        expect(screen.queryByRole("status")).toBeNull()
        expect(container.firstElementChild?.getAttribute("aria-hidden")).toBe("true")
        expect(container.querySelector(".uk-visually-hidden")).toBeNull()
    })

    it.each(["  ", "\t\n ", "\n"])("rótulo só com espaços em branco se comporta como sem rótulo", (label) => {
        const { container } = render(<Spinner label={label} />)

        expect(screen.queryByRole("status")).toBeNull()
        expect(container.firstElementChild?.getAttribute("aria-hidden")).toBe("true")
        expect(container.querySelector(".uk-visually-hidden")).toBeNull()
    })

    it("rótulo com texto e espaços ao redor continua sendo região de status", () => {
        render(<Spinner label="  Carregando  " />)

        expect(screen.getByRole("status").textContent).toBe("  Carregando  ")
    })

    it.each(limitSizes)("mede exatamente %i pixels no limite", (size) => {
        const { container } = render(<Spinner size={size} />)
        const icon = container.querySelector("svg")
        assert.isNotNull(icon)

        expect(icon.getAttribute("width")).toBe(String(size))
    })

    it("aceita tamanho de 12 a 24 e recusa 11 e 25 na checagem de tipos", () => {
        type Props = ComponentProps<typeof Spinner>

        expectTypeOf<{ size: 12 }>().toExtend<Props>()
        expectTypeOf<{ size: 24 }>().toExtend<Props>()
        expectTypeOf<{ size: 11 }>().not.toExtend<Props>()
        expectTypeOf<{ size: 25 }>().not.toExtend<Props>()
    })

    it("usa só classes com o prefixo uk-", () => {
        const { container } = render(<Spinner label="Carregando" />)
        const classes = [...container.querySelectorAll("[class]")].flatMap((element) => [...element.classList])

        expect(classes.every((name) => name.startsWith("uk-"))).toBe(true)
    })

    it("não tem violação de acessibilidade sem rótulo", async () => {
        const { container } = render(<Spinner />)

        expect(await runAxe(container)).toEqual([])
    })

    it("não tem violação de acessibilidade com rótulo", async () => {
        const { container } = render(<Spinner label="Carregando" />)

        expect(await runAxe(container)).toEqual([])
    })
})
