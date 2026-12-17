import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import StateCard from "../StateCard.tsx"
import Button from "../Button.tsx"
import ButtonLink from "../ButtonLink.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof StateCard>

const variants: Props["variant"][] = ["empty", "error", "info"]
const quietVariants: Props["variant"][] = ["empty", "info"]

describe("StateCard", () => {
    it("no estado vazio, mostra o texto principal e o ícone recebidos", () => {
        const { container } = render(<StateCard variant="empty" title="Nada por aqui" icon="search" />)

        expect(screen.getByText("Nada por aqui")).toBeTruthy()
        expect(container.querySelector("svg.uk-icon")).not.toBeNull()
    })

    it.each(variants)("no estado %s, mostra a marca do estado por classe, o texto principal e o apoio", (variant) => {
        const { container } = render(<StateCard variant={variant} title="Principal" description="Apoio" />)

        expect(container.querySelector(".uk-state-card")?.classList.contains(`uk-state-card--${variant}`)).toBe(true)
        expect(container.querySelector(".uk-state-card__title")?.textContent).toBe("Principal")
        expect(container.querySelector(".uk-state-card__description")?.textContent).toBe("Apoio")
    })

    it("mostra o ícone decorativo, escondido do leitor de tela", () => {
        const { container } = render(<StateCard variant="error" title="Falhou" icon="alert" />)
        const icon = container.querySelector(".uk-state-card__icon svg")

        expect(icon?.getAttribute("aria-hidden")).toBe("true")
    })

    it("sem apoio, sem ícone e sem ação, não deixa nada no lugar", () => {
        const { container } = render(<StateCard variant="info" title="Só o principal" />)

        expect(container.querySelector(".uk-state-card__description")).toBeNull()
        expect(container.querySelector(".uk-state-card__icon")).toBeNull()
        expect(container.querySelector(".uk-state-card__action")).toBeNull()
        expect(container.textContent).toBe("Só o principal")
    })

    it.each(["", "  ", "\t\n "])("apoio %j conta como ausente", (description) => {
        const { container } = render(<StateCard variant="empty" title="Principal" description={description} />)

        expect(container.querySelector(".uk-state-card__description")).toBeNull()
    })

    it("mostra a ação abaixo dos textos", () => {
        render(
            <StateCard variant="empty" title="Principal" description="Apoio" action={<Button>Criar</Button>} />
        )
        const description = screen.getByText("Apoio")
        const action = screen.getByRole("button", { name: "Criar" })

        expect(description.compareDocumentPosition(action) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })

    it("aceita um link como ação", () => {
        render(<StateCard variant="info" title="Principal" action={<ButtonLink href="/ajuda">Ajuda</ButtonLink>} />)

        expect(screen.getByRole("link", { name: "Ajuda" }).getAttribute("href")).toBe("/ajuda")
    })

    it("no erro, é anunciado como alerta por padrão", () => {
        render(<StateCard variant="error" title="Falhou" />)

        expect(screen.getByRole("alert").textContent).toBe("Falhou")
    })

    it("no erro, com o anúncio desligado, não tem papel de alerta", () => {
        render(<StateCard variant="error" title="Falhou" announce={false} />)

        expect(screen.queryByRole("alert")).toBeNull()
    })

    it.each(quietVariants)("no estado %s, nunca é alerta", (variant) => {
        render(<StateCard variant={variant} title="Principal" announce />)

        expect(screen.queryByRole("alert")).toBeNull()
    })

    it("não traz nenhum texto além do recebido", () => {
        const { container } = render(<StateCard variant="error" title="Principal" description="Apoio" icon="alert" />)

        expect(container.textContent).toBe("PrincipalApoio")
    })

    it("exige o estado e o texto principal, e só aceita os três estados e ícones do kit", () => {
        expectTypeOf<{ title: "T" }>().not.toExtend<Props>()
        expectTypeOf<{ variant: "empty" }>().not.toExtend<Props>()
        expectTypeOf<{ variant: "empty"; title: "T" }>().toExtend<Props>()
        expectTypeOf<{ variant: "warning"; title: "T" }>().not.toExtend<Props>()
        expectTypeOf<{ variant: "info"; title: "T"; icon: "nao-existe" }>().not.toExtend<Props>()
        expectTypeOf<{ variant: "info"; title: "T"; icon: "search" }>().toExtend<Props>()
    })

    it("não tem violação de acessibilidade nos três estados, com e sem ação", async () => {
        const { container } = render(
            <main>
                <StateCard variant="empty" title="Vazio" description="Apoio" icon="search" />
                <StateCard variant="error" title="Erro" icon="alert" action={<Button>Tentar</Button>} />
                <StateCard variant="info" title="Informação" action={<ButtonLink href="/ajuda">Ajuda</ButtonLink>} />
                <StateCard variant="error" title="Erro quieto" announce={false} />
            </main>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
