import { createRef, type ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import IconButton from "../IconButton.tsx"
import runAxe from "../../testing/runAxe.ts"

describe("IconButton", () => {
    it("tem o rótulo como nome acessível e é do tipo botão", () => {
        render(<IconButton icon="close" label="Fechar" />)
        const button = screen.getByRole("button", { name: "Fechar" })

        expect(button.getAttribute("type")).toBe("button")
        expect(button.getAttribute("aria-label")).toBe("Fechar")
        expect(button.textContent).toBe("")
    })

    it("mostra o ícone com 20 pixels, escondido do leitor de tela", () => {
        render(<IconButton icon="close" label="Fechar" />)
        const icon = screen.getByRole("button").querySelector("svg")
        assert.isNotNull(icon)

        expect(icon.getAttribute("width")).toBe("20")
        expect(icon.getAttribute("height")).toBe("20")
        expect(icon.getAttribute("aria-hidden")).toBe("true")
    })

    it("usa a classe com prefixo e mantém a classe extra", () => {
        render(<IconButton icon="menu" label="Menu" className="minha-classe" />)

        expect(screen.getByRole("button").getAttribute("class")).toBe("uk-icon-button minha-classe")
    })

    it("repassa referência, pressionado, expandido e controla", () => {
        const ref = createRef<HTMLButtonElement>()
        render(<IconButton icon="menu" label="Menu" ref={ref} aria-pressed="true" aria-expanded="false" aria-controls="painel" />)
        const button = screen.getByRole("button")

        expect(ref.current).toBe(button)
        expect(button.getAttribute("aria-pressed")).toBe("true")
        expect(button.getAttribute("aria-expanded")).toBe("false")
        expect(button.getAttribute("aria-controls")).toBe("painel")
    })

    it("chama a ação ao clicar", () => {
        const onClick = vi.fn()
        render(<IconButton icon="close" label="Fechar" onClick={onClick} />)

        fireEvent.click(screen.getByRole("button"))

        expect(onClick).toHaveBeenCalledTimes(1)
    })

    it("desabilitado, o clique não chama a ação", () => {
        const onClick = vi.fn()
        render(<IconButton icon="close" label="Fechar" disabled onClick={onClick} />)
        const button = screen.getByRole("button")

        fireEvent.click(button)

        expect(button.hasAttribute("disabled")).toBe(true)
        expect(onClick).not.toHaveBeenCalled()
    })

    it("recusa IconButton sem rótulo, sem ícone ou com conteúdo interno pela checagem de tipos", () => {
        type Props = ComponentProps<typeof IconButton>

        expectTypeOf<{ icon: "close" }>().not.toExtend<Props>()
        expectTypeOf<{ label: "Fechar" }>().not.toExtend<Props>()
        expectTypeOf<{ icon: "close"; label: "Fechar" }>().toExtend<Props>()
        expectTypeOf<"children">().not.toExtend<keyof Props>()
        expectTypeOf<"aria-label">().not.toExtend<keyof Props>()
        expectTypeOf<{ icon: "github"; label: "Fechar" }>().not.toExtend<Props>()
    })

    it("não tem violação de acessibilidade no uso correto", async () => {
        const { container } = render(
            <div>
                <IconButton icon="close" label="Fechar" />
                <IconButton icon="menu" label="Menu" aria-expanded="false" />
                <IconButton icon="star" label="Favoritar" aria-pressed="true" disabled />
            </div>
        )

        expect(await runAxe(container)).toEqual([])
    })

    it("com rótulo vazio, a verificação de acessibilidade acusa botão sem nome", async () => {
        const { container } = render(<IconButton icon="close" label="" />)

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
    })

    it.each(["  ", "\t\n ", "\n"])(
        "com rótulo só de espaços em branco, a verificação de acessibilidade acusa botão sem nome como no vazio",
        async (label) => {
            const { container } = render(<IconButton icon="close" label={label} />)

            const violations = await runAxe(container)

            expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
        }
    )

    it("rótulo com texto e espaços ao redor é o nome acessível como veio", () => {
        render(<IconButton icon="close" label="  Fechar  " />)

        expect(screen.getByRole("button").getAttribute("aria-label")).toBe("  Fechar  ")
    })
})
