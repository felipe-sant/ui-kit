import { describe, it, expect } from "vitest"
import { render } from "@testing-library/react"
import ExampleButton from "../ExampleButton.tsx"
import runAxe from "../runAxe.ts"

describe("acessibilidade do componente de exemplo", () => {
    it("não tem violações quando o botão tem nome", async () => {
        const { container } = render(<ExampleButton label="Salvar" />)

        expect(await runAxe(container)).toEqual([])
    })

    it("acusa a violação button-name quando o botão não tem nome", async () => {
        const { container } = render(<ExampleButton />)

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("button-name"))).toBe(true)
    })
})
