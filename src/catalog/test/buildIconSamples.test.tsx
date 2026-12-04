import { describe, it, expect } from "vitest"
import iconNames from "../../components/icon/iconNames.ts"
import buildIconSamples from "../buildIconSamples.tsx"

describe("buildIconSamples", () => {
    it("traz os 23 ícones do kit, na ordem da lista, sem marca", () => {
        const names = buildIconSamples().map((sample) => sample.name)

        expect(names).toEqual([...iconNames])
        expect(names).toHaveLength(23)
        expect(names).not.toContain("github")
        expect(names).not.toContain("linkedin")
    })

    it("desenha cada ícone com 24 pixels de largura e de altura", () => {
        for (const sample of buildIconSamples()) {
            expect(sample.markup).toMatch(/^<svg /)
            expect(sample.markup).toContain('width="24"')
            expect(sample.markup).toContain('height="24"')
        }
    })

    it("desenha cada ícone escondido do leitor de tela e na cor do texto", () => {
        for (const sample of buildIconSamples()) {
            expect(sample.markup).toContain('aria-hidden="true"')
            expect(sample.markup).toContain('stroke="currentColor"')
        }
    })
})
