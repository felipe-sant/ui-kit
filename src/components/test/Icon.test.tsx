import { assert, describe, it, expect, expectTypeOf } from "vitest"
import type { ComponentProps } from "react"
import { render } from "@testing-library/react"
import Icon from "../Icon.tsx"
import iconNames from "../icon/iconNames.ts"
import type { IconName, IconSize } from "../../index.ts"
import runAxe from "../../testing/runAxe.ts"

const limitSizes: IconSize[] = [12, 24]

const renderIcon = (props: ComponentProps<typeof Icon>): SVGElement => {
    const { container } = render(<Icon {...props} />)
    const svg = container.querySelector("svg")
    assert.isNotNull(svg)
    return svg
}

describe("Icon", () => {
    it("é escondido do leitor de tela e não recebe foco", () => {
        const icon = renderIcon({ name: "search" })

        expect(icon.getAttribute("aria-hidden")).toBe("true")
        expect(icon.getAttribute("focusable")).toBe("false")
    })

    it("usa a cor do texto, traço 2 e a classe com prefixo", () => {
        const icon = renderIcon({ name: "search" })

        expect(icon.getAttribute("stroke")).toBe("currentColor")
        expect(icon.getAttribute("stroke-width")).toBe("2")
        expect(icon.getAttribute("class")).toBe("uk-icon")
    })

    it("mede 16 pixels quando nenhum tamanho é passado", () => {
        const icon = renderIcon({ name: "search" })

        expect(icon.getAttribute("width")).toBe("16")
        expect(icon.getAttribute("height")).toBe("16")
    })

    it.each(limitSizes)("mede exatamente %i pixels no limite", (size) => {
        const icon = renderIcon({ name: "search", size })

        expect(icon.getAttribute("width")).toBe(String(size))
        expect(icon.getAttribute("height")).toBe(String(size))
    })

    it.each(iconNames)("desenha algo para o nome %s", (name) => {
        const icon = renderIcon({ name })

        expect(icon.querySelector("path, circle, rect, polygon")).not.toBeNull()
    })

    it("preenche só a estrela", () => {
        const filled = iconNames.filter((name) => renderIcon({ name }).getAttribute("fill") === "currentColor")

        expect(filled).toEqual(["star"])
    })

    it("não tem texto na tela nem no nome acessível", () => {
        const icon = renderIcon({ name: "alert" })

        expect(icon.textContent).toBe("")
        expect(icon.getAttribute("aria-label")).toBeNull()
    })

    it("recusa ícone de marca, nome inexistente e tamanho fora de 12 a 24", () => {
        type Props = ComponentProps<typeof Icon>

        expectTypeOf<{ name: "github" }>().not.toExtend<Props>()
        expectTypeOf<{ name: "linkedin" }>().not.toExtend<Props>()
        expectTypeOf<{ name: "inexistente" }>().not.toExtend<Props>()
        expectTypeOf<{ name: "search"; size: 11 }>().not.toExtend<Props>()
        expectTypeOf<{ name: "search"; size: 25 }>().not.toExtend<Props>()
        expectTypeOf<{ name: "search"; size: 12 }>().toExtend<Props>()
        expectTypeOf<{ name: "search"; size: 24 }>().toExtend<Props>()
        expectTypeOf<{}>().not.toExtend<Props>()
    })

    it("expõe os tipos de nome e de tamanho pela entrada pública", () => {
        expectTypeOf<IconName>().toEqualTypeOf<(typeof iconNames)[number]>()
        expectTypeOf<IconSize>().toEqualTypeOf<12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24>()
    })

    it("não tem violação de acessibilidade dentro de um botão com nome", async () => {
        const { container } = render(
            <button type="button" aria-label="Buscar">
                <Icon name="search" />
            </button>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
