import { createRef } from "react"
import type { ComponentProps } from "react"
import { afterEach, describe, it, expect, expectTypeOf } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import FallbackImage from "../FallbackImage.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof FallbackImage>

const PICTURE = "https://exemplo.com/foto.png"
const OTHER_PICTURE = "https://exemplo.com/outra.png"

const setLoadState = (state: { complete: boolean; naturalWidth: number }) => {
    Object.defineProperty(HTMLImageElement.prototype, "complete", { value: state.complete, configurable: true })
    Object.defineProperty(HTMLImageElement.prototype, "naturalWidth", { value: state.naturalWidth, configurable: true })
}

const failImage = () => fireEvent.error(screen.getByRole("img"))

describe("FallbackImage", () => {
    afterEach(() => {
        Reflect.deleteProperty(HTMLImageElement.prototype, "complete")
        Reflect.deleteProperty(HTMLImageElement.prototype, "naturalWidth")
    })

    it("mostra a imagem com o texto alternativo e repassa os atributos comuns de imagem", () => {
        render(<FallbackImage src={PICTURE} alt="Foto do projeto" loading="lazy" width={320} className="minha" id="foto" />)
        const image = screen.getByRole("img", { name: "Foto do projeto" })

        expect(image.tagName).toBe("IMG")
        expect(image.getAttribute("src")).toBe(PICTURE)
        expect(image.getAttribute("loading")).toBe("lazy")
        expect(image.getAttribute("width")).toBe("320")
        expect(image.id).toBe("foto")
        expect(image.classList.contains("uk-fallback-image")).toBe(true)
        expect(image.classList.contains("minha")).toBe(true)
    })

    it("repassa a referência da imagem", () => {
        const ref = createRef<HTMLImageElement>()

        render(<FallbackImage src={PICTURE} alt="Foto" ref={ref} />)

        expect(ref.current).toBe(screen.getByRole("img"))
    })

    it("mostra a reserva quando a imagem não carrega, com o texto alternativo como nome", () => {
        render(<FallbackImage src={PICTURE} alt="Foto do projeto" className="minha" placeholderClassName="reserva" />)

        failImage()
        const placeholder = screen.getByRole("img", { name: "Foto do projeto" })

        expect(placeholder.tagName).toBe("DIV")
        expect(placeholder.classList.contains("uk-fallback-image__placeholder")).toBe(true)
        expect(placeholder.classList.contains("minha")).toBe(true)
        expect(placeholder.classList.contains("reserva")).toBe(true)
        expect(document.querySelector("img")).toBeNull()
    })

    it("não tenta carregar de novo sozinha depois da falha", () => {
        const { rerender } = render(<FallbackImage src={PICTURE} alt="Foto" />)
        failImage()

        rerender(<FallbackImage src={PICTURE} alt="Foto" className="outra" />)

        expect(document.querySelector("img")).toBeNull()
        expect(screen.getByRole("img").tagName).toBe("DIV")
    })

    it("tenta carregar de novo quando o endereço muda depois de uma falha", () => {
        const { rerender } = render(<FallbackImage src={PICTURE} alt="Foto" />)
        failImage()

        rerender(<FallbackImage src={OTHER_PICTURE} alt="Foto" />)

        expect(document.querySelector("img")?.getAttribute("src")).toBe(OTHER_PICTURE)
    })

    it("mostra a reserva quando a imagem já falhou antes de a página ficar interativa", () => {
        setLoadState({ complete: true, naturalWidth: 0 })

        render(<FallbackImage src={PICTURE} alt="Foto do projeto" />)

        expect(screen.getByRole("img", { name: "Foto do projeto" }).tagName).toBe("DIV")
    })

    it("mantém a imagem quando ela já terminou de carregar com sucesso antes de montar", () => {
        setLoadState({ complete: true, naturalWidth: 640 })

        render(<FallbackImage src={PICTURE} alt="Foto" />)

        expect(screen.getByRole("img").tagName).toBe("IMG")
    })

    it("mantém a imagem enquanto ela ainda está carregando", () => {
        setLoadState({ complete: false, naturalWidth: 0 })

        render(<FallbackImage src={PICTURE} alt="Foto" />)

        expect(screen.getByRole("img").tagName).toBe("IMG")
    })

    it.each([undefined, ""])("com o endereço %j mostra a reserva direto", (source) => {
        render(<FallbackImage src={source} alt="Foto" />)

        expect(document.querySelector("img")).toBeNull()
        expect(screen.getByRole("img", { name: "Foto" }).classList.contains("uk-fallback-image__placeholder")).toBe(true)
    })

    it("decorativa fica escondida do leitor de tela, na imagem e na reserva", () => {
        const { container } = render(<FallbackImage src={PICTURE} alt="Enfeite" decorative />)
        const image = container.querySelector("img")
        if (!image) {
            throw new Error("A imagem decorativa não foi renderizada")
        }

        expect(image.getAttribute("aria-hidden")).toBe("true")
        expect(screen.queryByRole("img")).toBeNull()

        fireEvent.error(image)
        const placeholder = container.querySelector(".uk-fallback-image__placeholder")

        expect(placeholder?.getAttribute("aria-hidden")).toBe("true")
        expect(placeholder?.hasAttribute("aria-label")).toBe(false)
        expect(screen.queryByRole("img")).toBeNull()
    })

    it("não acrescenta nenhum texto na tela", () => {
        const { container } = render(<FallbackImage src={undefined} alt="Foto" />)

        expect(container.textContent).toBe("")
    })

    it.each(["", "   "])("com o texto alternativo %j na reserva, renderiza sem defesa e a verificação acusa a falta de nome", async (alt) => {
        const { container } = render(<FallbackImage src={undefined} alt={alt} />)

        const violations = await runAxe(container)

        expect(violations.some((violation) => violation.startsWith("role-img-alt"))).toBe(true)
    })

    it("recusa, pela checagem de tipos, a falta do texto alternativo", () => {
        expectTypeOf<{ src: string }>().not.toExtend<Props>()
        expectTypeOf<{ src: string; alt: string }>().toExtend<Props>()
    })

    it("passa na verificação de acessibilidade com a imagem e com a reserva", async () => {
        const { container } = render(
            <main>
                <FallbackImage src={PICTURE} alt="Foto do projeto" />
                <FallbackImage src={undefined} alt="Foto sem endereço" />
                <FallbackImage src={PICTURE} alt="Enfeite" decorative />
            </main>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
