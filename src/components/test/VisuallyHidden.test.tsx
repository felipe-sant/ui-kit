import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf } from "vitest"
import { render, screen } from "@testing-library/react"
import VisuallyHidden from "../VisuallyHidden.tsx"
import runAxe from "../../testing/runAxe.ts"

describe("VisuallyHidden", () => {
    it("mostra o conteúdo só para o leitor de tela, com a classe de texto escondido do kit", () => {
        render(<VisuallyHidden>Abre em nova aba</VisuallyHidden>)
        const hidden = screen.getByText("Abre em nova aba")

        expect(hidden.classList.contains("uk-visually-hidden")).toBe(true)
    })

    it("é um trecho em linha e sem papel por padrão", () => {
        const { container } = render(<VisuallyHidden>Texto</VisuallyHidden>)
        const hidden = container.firstElementChild

        expect(hidden?.tagName).toBe("SPAN")
        expect(hidden?.hasAttribute("role")).toBe(false)
    })

    it("vira um bloco quando pedido", () => {
        const { container } = render(<VisuallyHidden as="div">Texto</VisuallyHidden>)

        expect(container.firstElementChild?.tagName).toBe("DIV")
    })

    it("recebe um papel, como região de status", () => {
        render(<VisuallyHidden role="status">Salvo</VisuallyHidden>)

        expect(screen.getByRole("status").textContent).toBe("Salvo")
    })

    it("sem conteúdo, o elemento existe vazio para receber um anúncio depois", () => {
        const { container, rerender } = render(<VisuallyHidden role="status">{""}</VisuallyHidden>)
        const status = screen.getByRole("status")

        expect(status.textContent).toBe("")
        expect(container.querySelectorAll(".uk-visually-hidden")).toHaveLength(1)

        rerender(<VisuallyHidden role="status">Pronto</VisuallyHidden>)

        expect(screen.getByRole("status")).toBe(status)
        expect(status.textContent).toBe("Pronto")
    })

    it("não acrescenta nenhum texto além do recebido", () => {
        const { container } = render(<VisuallyHidden>Só isto</VisuallyHidden>)

        expect(container.textContent).toBe("Só isto")
    })

    it("recusa, pela checagem de tipos, a falta do conteúdo", () => {
        type Props = ComponentProps<typeof VisuallyHidden>

        expectTypeOf<{}>().not.toExtend<Props>()
        expectTypeOf<{ children: string }>().toExtend<Props>()
    })

    it("passa na verificação de acessibilidade como trecho, bloco e região de status", async () => {
        const { container } = render(
            <main>
                <p>
                    Link <VisuallyHidden>escondido</VisuallyHidden>
                </p>
                <VisuallyHidden as="div">Bloco</VisuallyHidden>
                <VisuallyHidden role="status">Anúncio</VisuallyHidden>
            </main>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
