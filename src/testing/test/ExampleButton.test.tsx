import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import ExampleButton from "../ExampleButton.tsx"

describe("ExampleButton", () => {
    it("renderiza um botão com o nome acessível recebido", () => {
        render(<ExampleButton label="Salvar" />)

        expect(screen.getByRole("button", { name: "Salvar" })).toBeTruthy()
    })

    it("usa uma classe com o prefixo uk-", () => {
        render(<ExampleButton label="Salvar" />)

        expect(screen.getByRole("button").className).toMatch(/^uk-/)
    })
})
