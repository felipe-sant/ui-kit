import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import Section from "../Section.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof Section>

const levels: Props["headingLevel"][] = [2, 3, 4, 5, 6]

describe("Section", () => {
    it("com nível 3, mostra o título como título de nível 3 com o id recebido", () => {
        render(
            <Section headingId="projetos" title="Projetos" headingLevel={3}>
                Conteúdo
            </Section>
        )
        const heading = screen.getByRole("heading", { level: 3, name: "Projetos" })

        expect(heading.id).toBe("projetos")
    })

    it.each(levels)("o nível %s vira o título desse nível", (level) => {
        const { container } = render(
            <Section headingId="titulo" title="Título" headingLevel={level}>
                Conteúdo
            </Section>
        )

        expect(container.querySelector(`h${level}#titulo`)).not.toBeNull()
    })

    it("é anunciada como região com o título como nome", () => {
        render(
            <Section headingId="projetos" title="Projetos" headingLevel={2}>
                Conteúdo
            </Section>
        )

        expect(screen.getByRole("region", { name: "Projetos" })).toBeTruthy()
    })

    it("duas seções na mesma página têm cada uma o próprio título como nome", () => {
        render(
            <>
                <Section headingId="a" title="Primeira" headingLevel={2}>
                    A
                </Section>
                <Section headingId="b" title="Segunda" headingLevel={2}>
                    B
                </Section>
            </>
        )

        expect(screen.getByRole("region", { name: "Primeira" }).textContent).toContain("A")
        expect(screen.getByRole("region", { name: "Segunda" }).textContent).toContain("B")
    })

    it("mostra o conteúdo dentro da seção", () => {
        render(
            <Section headingId="projetos" title="Projetos" headingLevel={2}>
                <p>Lista de projetos</p>
            </Section>
        )

        expect(screen.getByRole("region", { name: "Projetos" }).textContent).toContain("Lista de projetos")
    })

    it("mostra a dica abaixo do título", () => {
        render(
            <Section headingId="projetos" title="Projetos" headingLevel={2} hint="Os mais recentes">
                Conteúdo
            </Section>
        )
        const heading = screen.getByRole("heading", { name: "Projetos" })
        const hint = screen.getByText("Os mais recentes")

        expect(heading.compareDocumentPosition(hint) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    })

    it.each([undefined, "", "  ", "\t\n "])("dica %j não mostra nada no lugar", (hint) => {
        const { container } = render(
            <Section headingId="projetos" title="Projetos" headingLevel={2} hint={hint}>
                Conteúdo
            </Section>
        )

        expect(container.querySelector(".uk-section__hint")).toBeNull()
    })

    it("o título recebe foco por código e fica fora da ordem do Tab", () => {
        render(
            <Section headingId="projetos" title="Projetos" headingLevel={2}>
                Conteúdo
            </Section>
        )
        const heading = screen.getByRole("heading", { name: "Projetos" })

        heading.focus()

        expect(document.activeElement).toBe(heading)
        expect(heading.getAttribute("tabindex")).toBe("-1")
    })

    it("não traz nenhum texto além do recebido", () => {
        const { container } = render(
            <Section headingId="projetos" title="Projetos" headingLevel={2}>
                Conteúdo
            </Section>
        )

        expect(container.textContent).toBe("ProjetosConteúdo")
    })

    it("exige id do título, título, nível e conteúdo, e só aceita níveis de 2 a 6", () => {
        expectTypeOf<{ title: "T"; headingLevel: 2; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ headingId: "i"; headingLevel: 2; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ headingId: "i"; title: "T"; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ headingId: "i"; title: "T"; headingLevel: 2 }>().not.toExtend<Props>()
        expectTypeOf<{ headingId: "i"; title: "T"; headingLevel: 1; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ headingId: "i"; title: "T"; headingLevel: 7; children: "c" }>().not.toExtend<Props>()
        expectTypeOf<{ headingId: "i"; title: "T"; headingLevel: 6; children: "c" }>().toExtend<Props>()
        expectTypeOf<{ headingId: "i"; title: "T"; headingLevel: 2; hint: "d"; children: "c" }>().toExtend<Props>()
    })

    it("não tem violação de acessibilidade com e sem dica", async () => {
        const { container } = render(
            <main>
                <h1>Página</h1>
                <Section headingId="a" title="Sem dica" headingLevel={2}>
                    <p>Texto</p>
                </Section>
                <Section headingId="b" title="Com dica" headingLevel={2} hint="Uma dica">
                    <p>Texto</p>
                </Section>
            </main>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
