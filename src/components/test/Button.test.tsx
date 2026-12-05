import { createRef, type ComponentProps } from "react"
import { describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import Button from "../Button.tsx"
import runAxe from "../../testing/runAxe.ts"

const variants: NonNullable<ComponentProps<typeof Button>["variant"]>[] = ["primary", "secondary", "ghost"]
const sizes: NonNullable<ComponentProps<typeof Button>["size"]>[] = ["sm", "md", "lg"]

describe("Button", () => {
    it("é principal, médio, do tipo botão e sem ícone por padrão", () => {
        render(<Button>Enviar</Button>)
        const button = screen.getByRole("button", { name: "Enviar" })

        expect(button.getAttribute("class")).toBe("uk-button uk-button--primary uk-button--md")
        expect(button.getAttribute("type")).toBe("button")
        expect(button.querySelector("svg")).toBeNull()
    })

    it.each(variants)("aplica a classe da variação %s", (variant) => {
        render(<Button variant={variant}>Enviar</Button>)

        expect(screen.getByRole("button").classList.contains(`uk-button--${variant}`)).toBe(true)
    })

    it.each(sizes)("aplica a classe do tamanho %s", (size) => {
        render(<Button size={size}>Enviar</Button>)

        expect(screen.getByRole("button").classList.contains(`uk-button--${size}`)).toBe(true)
    })

    it("ocupa a largura toda só quando pedido", () => {
        const { rerender } = render(<Button>Enviar</Button>)
        expect(screen.getByRole("button").classList.contains("uk-button--full-width")).toBe(false)

        rerender(<Button fullWidth>Enviar</Button>)
        expect(screen.getByRole("button").classList.contains("uk-button--full-width")).toBe(true)
    })

    it("mantém a classe extra recebida", () => {
        render(<Button className="minha-classe">Enviar</Button>)
        const button = screen.getByRole("button")

        expect(button.classList.contains("minha-classe")).toBe(true)
        expect(button.classList.contains("uk-button")).toBe(true)
    })

    it("mostra o ícone antes do texto por padrão, fora do nome acessível", () => {
        render(<Button icon="download">Baixar</Button>)
        const button = screen.getByRole("button", { name: "Baixar" })

        expect(button.firstElementChild?.tagName.toLowerCase()).toBe("svg")
        expect(button.lastChild?.nodeType).toBe(Node.TEXT_NODE)
    })

    it("mostra o ícone depois do texto quando a posição é o fim", () => {
        render(
            <Button icon="arrowRight" iconPosition="end">
                Próximo
            </Button>
        )
        const button = screen.getByRole("button", { name: "Próximo" })

        expect(button.lastElementChild?.tagName.toLowerCase()).toBe("svg")
        expect(button.firstChild?.nodeType).toBe(Node.TEXT_NODE)
    })

    it("carregando, o indicador ocupa o lugar do ícone e o botão fica ocupado e indisponível", () => {
        render(
            <Button loading icon="download">
                Baixar
            </Button>
        )
        const button = screen.getByRole("button", { name: "Baixar" })

        expect(button.getAttribute("aria-busy")).toBe("true")
        expect(button.getAttribute("aria-disabled")).toBe("true")
        expect(button.querySelectorAll("svg")).toHaveLength(1)
        expect(button.querySelector(".uk-spinner")).not.toBeNull()
        expect(button.firstElementChild?.classList.contains("uk-spinner")).toBe(true)
    })

    it("carregando sem ícone, o indicador aparece na posição do ícone", () => {
        render(
            <Button loading iconPosition="end">
                Salvar
            </Button>
        )
        const button = screen.getByRole("button")

        expect(button.lastElementChild?.classList.contains("uk-spinner")).toBe(true)
    })

    it("carregando continua recebendo foco", () => {
        render(<Button loading>Salvar</Button>)
        const button = screen.getByRole("button")

        button.focus()

        expect(document.activeElement).toBe(button)
    })

    it("carregando, o clique não chama a ação", () => {
        const onClick = vi.fn()
        render(
            <Button loading onClick={onClick}>
                Salvar
            </Button>
        )

        fireEvent.click(screen.getByRole("button"))

        expect(onClick).not.toHaveBeenCalled()
    })

    it("sem carregar, o clique chama a ação uma vez", () => {
        const onClick = vi.fn()
        render(<Button onClick={onClick}>Salvar</Button>)

        fireEvent.click(screen.getByRole("button"))

        expect(onClick).toHaveBeenCalledTimes(1)
    })

    it("desabilitado, o clique não chama a ação", () => {
        const onClick = vi.fn()
        render(
            <Button disabled onClick={onClick}>
                Salvar
            </Button>
        )

        fireEvent.click(screen.getByRole("button"))

        expect(onClick).not.toHaveBeenCalled()
    })

    it("repassa o tipo enviar, a referência e os atributos de acessibilidade", () => {
        const ref = createRef<HTMLButtonElement>()
        render(
            <Button type="submit" ref={ref} aria-describedby="ajuda" data-teste="sim">
                Enviar
            </Button>
        )
        const button = screen.getByRole("button")

        expect(button.getAttribute("type")).toBe("submit")
        expect(ref.current).toBe(button)
        expect(button.getAttribute("aria-describedby")).toBe("ajuda")
        expect(button.getAttribute("data-teste")).toBe("sim")
    })

    it("respeita o aria-disabled recebido quando não está carregando", () => {
        render(<Button aria-disabled="true">Enviar</Button>)

        expect(screen.getByRole("button").getAttribute("aria-disabled")).toBe("true")
    })

    it("recusa Button sem texto pela checagem de tipos", () => {
        type Props = ComponentProps<typeof Button>

        expectTypeOf<{}>().not.toExtend<Props>()
        expectTypeOf<{ children: string }>().toExtend<Props>()
        expectTypeOf<{ children: string; variant: "outra" }>().not.toExtend<Props>()
        expectTypeOf<{ children: string; icon: "github" }>().not.toExtend<Props>()
    })

    it("não tem violação de acessibilidade em cada variação e carregando", async () => {
        const { container } = render(
            <div>
                <Button>Principal</Button>
                <Button variant="secondary" icon="download">
                    Secundário
                </Button>
                <Button variant="ghost" iconPosition="end" icon="arrowRight">
                    Discreto
                </Button>
                <Button loading>Carregando</Button>
                <Button disabled>Desabilitado</Button>
            </div>
        )

        expect(await runAxe(container)).toEqual([])
    })

    it("com texto vazio, a verificação de acessibilidade acusa botão sem nome", async () => {
        const { container } = render(<Button>{""}</Button>)

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
    })
})
