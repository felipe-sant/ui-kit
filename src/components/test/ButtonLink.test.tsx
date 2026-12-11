import { createRef } from "react"
import type { ComponentProps, ComponentPropsWithoutRef } from "react"
import { describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import ButtonLink from "../ButtonLink.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof ButtonLink>

const variants: NonNullable<Props["variant"]>[] = ["primary", "secondary", "ghost"]
const sizes: NonNullable<Props["size"]>[] = ["sm", "md", "lg"]

describe("ButtonLink", () => {
    it("é um link de verdade para o destino interno, na mesma aba e sem papel de botão", () => {
        render(<ButtonLink href="/projetos">Ver projetos</ButtonLink>)
        const link = screen.getByRole("link", { name: "Ver projetos" })

        expect(link.tagName).toBe("A")
        expect(link.getAttribute("href")).toBe("/projetos")
        expect(link.hasAttribute("target")).toBe(false)
        expect(link.hasAttribute("rel")).toBe(false)
        expect(link.hasAttribute("role")).toBe(false)
        expect(screen.queryByRole("button")).toBeNull()
    })

    it("marcado como externo, abre em outra aba com proteção de origem", () => {
        render(
            <ButtonLink href="https://exemplo.com" external>
                Abrir site
            </ButtonLink>
        )
        const link = screen.getByRole("link", { name: "Abrir site" })

        expect(link.tagName).toBe("A")
        expect(link.getAttribute("target")).toBe("_blank")
        expect(link.getAttribute("rel")).toBe("noopener noreferrer")
    })

    it("marcado como externo, abre em outra aba mesmo com endereço que parece interno", () => {
        render(
            <ButtonLink href="/arquivo.pdf" external>
                Abrir
            </ButtonLink>
        )

        expect(screen.getByRole("link", { name: "Abrir" }).getAttribute("target")).toBe("_blank")
    })

    it("sem a marca de externo, abre na mesma aba mesmo com endereço que parece externo", () => {
        render(<ButtonLink href="https://exemplo.com">Abrir</ButtonLink>)
        const link = screen.getByRole("link", { name: "Abrir" })

        expect(link.hasAttribute("target")).toBe(false)
        expect(link.hasAttribute("rel")).toBe(false)
    })

    it("o aviso de externo faz parte do nome do link e fica fora da vista", () => {
        render(
            <ButtonLink href="https://exemplo.com" external externalNotice="abre em nova aba">
                Abrir site
            </ButtonLink>
        )
        const link = screen.getByRole("link", { name: "Abrir site abre em nova aba" })

        expect(screen.getByText("abre em nova aba").classList.contains("uk-visually-hidden")).toBe(true)
        expect(link.textContent).toBe("Abrir site abre em nova aba")
    })

    it.each([undefined, "", "   "])("com o aviso %j não acrescenta nada ao link", (notice) => {
        render(
            <ButtonLink href="https://exemplo.com" external externalNotice={notice}>
                Abrir site
            </ButtonLink>
        )

        expect(screen.getByRole("link", { name: "Abrir site" }).textContent).toBe("Abrir site")
        expect(document.querySelector(".uk-visually-hidden")).toBeNull()
    })

    it("mostra como veio o aviso com espaços ao redor do texto", () => {
        render(
            <ButtonLink href="https://exemplo.com" external externalNotice=" nova aba ">
                Abrir
            </ButtonLink>
        )

        expect(screen.getByText("nova aba").textContent).toBe(" nova aba ")
    })

    it("sem o aviso passado, o aviso não aparece para destino interno", () => {
        render(
            <ButtonLink href="/x" externalNotice="abre em nova aba">
                Ir
            </ButtonLink>
        )

        expect(screen.queryByText("abre em nova aba")).toBeNull()
    })

    it("o componente de link de quem usa recebe o destino, as classes e os atributos, e continua sendo uma âncora", () => {
        const received: ComponentPropsWithoutRef<"a">[] = []
        const RouterLink = (props: ComponentPropsWithoutRef<"a">) => {
            received.push(props)
            return <a {...props} data-router="sim" />
        }

        render(
            <ButtonLink href="/sobre" linkComponent={RouterLink} aria-label="Sobre mim" id="sobre">
                Sobre
            </ButtonLink>
        )
        const link = screen.getByRole("link", { name: "Sobre mim" })

        expect(link.tagName).toBe("A")
        expect(link.getAttribute("data-router")).toBe("sim")
        expect(received[0]?.href).toBe("/sobre")
        expect(received[0]?.className).toBe("uk-button uk-button--primary uk-button--md uk-button-link")
        expect(received[0]?.id).toBe("sobre")
    })

    it("o componente de link de quem usa não é usado no destino externo", () => {
        const RouterLink = (props: ComponentPropsWithoutRef<"a">) => <a {...props} data-router="sim" />

        render(
            <ButtonLink href="https://exemplo.com" external linkComponent={RouterLink}>
                Fora
            </ButtonLink>
        )

        expect(screen.getByRole("link", { name: "Fora" }).hasAttribute("data-router")).toBe(false)
    })

    it("é principal e média por padrão", () => {
        render(<ButtonLink href="/x">Ir</ButtonLink>)

        expect(screen.getByRole("link").className).toBe("uk-button uk-button--primary uk-button--md uk-button-link")
    })

    it.each(variants)("aplica as classes do botão para a variação %s", (variant) => {
        render(
            <ButtonLink href="/x" variant={variant}>
                Ir
            </ButtonLink>
        )

        expect(screen.getByRole("link").classList.contains(`uk-button--${variant}`)).toBe(true)
    })

    it.each(sizes)("aplica as classes do botão para o tamanho %s", (size) => {
        render(
            <ButtonLink href="/x" size={size}>
                Ir
            </ButtonLink>
        )

        expect(screen.getByRole("link").classList.contains(`uk-button--${size}`)).toBe(true)
    })

    it("repassa a classe extra, os atributos e a referência", () => {
        const ref = createRef<HTMLAnchorElement>()

        render(
            <ButtonLink href="/x" className="extra" id="meu-link" aria-describedby="dica" ref={ref}>
                Ir
            </ButtonLink>
        )
        const link = screen.getByRole("link")

        expect(link.classList.contains("extra")).toBe(true)
        expect(link.id).toBe("meu-link")
        expect(link.getAttribute("aria-describedby")).toBe("dica")
        expect(ref.current).toBe(link)
    })

    it("recebe foco pelo teclado", () => {
        render(<ButtonLink href="/x">Ir</ButtonLink>)
        const link = screen.getByRole("link")

        link.focus()

        expect(document.activeElement).toBe(link)
    })

    it.each(["", "   "])("com o texto %j renderiza sem defesa e a verificação acusa o link sem nome", async (text) => {
        const { container } = render(<ButtonLink href="/x">{text}</ButtonLink>)

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("link-name"))).toBe(true)
    })

    it("recusa, pela checagem de tipos, a falta do texto ou do destino", () => {
        expectTypeOf<{ href: string }>().not.toExtend<Props>()
        expectTypeOf<{ children: string }>().not.toExtend<Props>()
        expectTypeOf<{ href: string; children: string }>().toExtend<Props>()
    })

    it("passa na verificação de acessibilidade nos dois destinos e em todas as variações", async () => {
        const { container } = render(
            <main>
                {variants.map((variant) => (
                    <ButtonLink key={variant} href="/interno" variant={variant}>
                        Interno {variant}
                    </ButtonLink>
                ))}
                <ButtonLink href="https://exemplo.com" external externalNotice="abre em nova aba">
                    Externo
                </ButtonLink>
            </main>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
