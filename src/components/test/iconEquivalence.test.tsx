import { assert, describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import Icon from "../Icon.tsx"
import iconNames from "../icon/iconNames.ts"
import portfolioIconDrawings from "./portfolioIconDrawings.ts"

const renderIcon = (name: (typeof iconNames)[number]): SVGElement => {
    const { container } = render(<Icon name={name} />)
    const svg = container.querySelector("svg")
    assert.isNotNull(svg)
    return svg
}

const readDrawing = (svg: SVGElement): Array<[string, Record<string, string>]> =>
    [...svg.children].map((element) => [
        element.tagName.toLowerCase(),
        Object.fromEntries([...element.attributes].map((attribute) => [attribute.name, attribute.value]))
    ])

describe("equivalência dos ícones com o portfólio", () => {
    it("o kit tem exatamente os nomes do portfólio, sem GitHub e LinkedIn", () => {
        expect([...iconNames].sort()).toEqual(Object.keys(portfolioIconDrawings).sort())
    })

    it.each(iconNames)("o desenho de %s tem as mesmas peças, na mesma ordem e medidas", (name) => {
        expect(readDrawing(renderIcon(name))).toEqual(portfolioIconDrawings[name])
    })

    it.each(iconNames)("o invólucro de %s tem área 24, traço 2 na cor do texto e pontas arredondadas", (name) => {
        const svg = renderIcon(name)

        expect(svg.getAttribute("viewBox")).toBe("0 0 24 24")
        expect(svg.getAttribute("stroke")).toBe("currentColor")
        expect(svg.getAttribute("stroke-width")).toBe("2")
        expect(svg.getAttribute("stroke-linecap")).toBe("round")
        expect(svg.getAttribute("stroke-linejoin")).toBe("round")
        expect(svg.getAttribute("aria-hidden")).toBe("true")
    })

    it.each(iconNames)("%s só é preenchido se for a estrela", (name) => {
        expect(renderIcon(name).getAttribute("fill")).toBe(name === "star" ? "currentColor" : "none")
    })
})
