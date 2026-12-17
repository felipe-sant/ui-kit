import { useState } from "react"
import type { ComponentProps } from "react"
import { describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import RadioChipGroup from "../RadioChipGroup.tsx"
import runAxe from "../../testing/runAxe.ts"

type Props = ComponentProps<typeof RadioChipGroup>

const CHECK_ICON_SIZE = 14

const options = [
    { value: "pt", label: "Português" },
    { value: "en", label: "Inglês" },
    { value: "es", label: "Espanhol" }
]

const renderGroup = (props: Partial<Props> = {}) =>
    render(<RadioChipGroup legend="Idioma" options={options} value="pt" onChange={vi.fn()} {...props} />)

const radios = () => screen.getAllByRole<HTMLInputElement>("radio")

const radioAt = (index: number, scope: HTMLElement = document.body): HTMLInputElement => {
    const radio = scope.querySelectorAll("input")[index]
    if (!radio) {
        throw new Error(`Opção ${index} não encontrada`)
    }
    return radio
}

const ControlledOptionalGroup = ({ initial }: { initial: string | undefined }) => {
    const [value, setValue] = useState(initial)
    return <RadioChipGroup legend="Idioma" options={options} allowNone value={value} onChange={setValue} />
}

describe("RadioChipGroup", () => {
    it("é um grupo com a legenda como nome e uma opção por item, na ordem recebida", () => {
        const { container } = renderGroup()

        expect(screen.getByRole("group", { name: "Idioma" })).toBeTruthy()
        expect(container.querySelector("fieldset > legend")?.textContent).toBe("Idioma")
        expect(radios().map((radio) => radio.value)).toEqual(["pt", "en", "es"])
        expect(screen.getAllByText(/./, { selector: ".uk-radio-chip-group__text" }).map((text) => text.textContent)).toEqual(["Português", "Inglês", "Espanhol"])
    })

    it("marca a opção do valor recebido e nenhuma outra", () => {
        renderGroup({ value: "en" })

        expect(radios().map((radio) => radio.checked)).toEqual([false, true, false])
    })

    it("toda opção reserva o ícone de confirmação de 14 pixels, escondido do leitor de tela, para a largura não mudar", () => {
        const { container } = renderGroup({ value: "en" })
        const icons = container.querySelectorAll("svg")

        expect(icons).toHaveLength(options.length)
        for (const icon of icons) {
            expect(icon.getAttribute("width")).toBe(String(CHECK_ICON_SIZE))
            expect(icon.getAttribute("aria-hidden")).toBe("true")
            expect(icon.parentElement?.classList.contains("uk-radio-chip-group__check")).toBe(true)
            expect(icon.closest("label")?.querySelector("input")).toBeTruthy()
        }
    })

    it("as opções são nativas, do mesmo grupo e recebem foco", () => {
        renderGroup()
        const names = new Set(radios().map((radio) => radio.name))

        expect(names.size).toBe(1)
        expect([...names][0]).not.toBe("")

        radios()[1]?.focus()

        expect(document.activeElement).toBe(radios()[1])
    })

    it("clicar numa opção não marcada avisa o novo valor", () => {
        const onChange = vi.fn()
        renderGroup({ onChange })

        fireEvent.click(radioAt(1))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("en")
    })

    it("chegar na opção pelas setas, que o navegador trata como marcar a opção, avisa o novo valor", () => {
        const onChange = vi.fn()
        renderGroup({ onChange })

        fireEvent.click(radioAt(2))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("es")
    })

    it("no padrão, acionar a opção já marcada não avisa nada", () => {
        const onChange = vi.fn()
        renderGroup({ onChange })

        fireEvent.click(radioAt(0))

        expect(onChange).not.toHaveBeenCalled()
        expect(radios()[0]?.checked).toBe(true)
    })

    it("com nenhuma permitida, começa sem valor e sem nenhuma opção marcada", () => {
        renderGroup({ allowNone: true, value: undefined })

        expect(radios().every((radio) => !radio.checked)).toBe(true)
    })

    it("com nenhuma permitida, acionar a opção marcada avisa sem valor", () => {
        const onChange = vi.fn()
        renderGroup({ allowNone: true, value: "en", onChange })

        fireEvent.click(radioAt(1))

        expect(onChange).toHaveBeenCalledExactlyOnceWith(undefined)
    })

    describe("Espaço na opção marcada, como o Chrome faz: teclas sem nenhum clique", () => {
        const pressSpace = (radio: HTMLInputElement) => {
            fireEvent.keyDown(radio, { key: " ", code: "Space" })
            fireEvent.keyUp(radio, { key: " ", code: "Space" })
        }

        it("com nenhuma permitida, Espaço na opção marcada avisa sem valor", () => {
            const onChange = vi.fn()
            renderGroup({ allowNone: true, value: "en", onChange })

            pressSpace(radioAt(1))

            expect(onChange).toHaveBeenCalledExactlyOnceWith(undefined)
        })

        it("segurar o Espaço, com várias repetições da tecla, desmarca uma só vez", () => {
            const onChange = vi.fn()
            renderGroup({ allowNone: true, value: "en", onChange })
            const radio = radioAt(1)

            fireEvent.keyDown(radio, { key: " ", code: "Space" })
            fireEvent.keyDown(radio, { key: " ", code: "Space", repeat: true })
            fireEvent.keyDown(radio, { key: " ", code: "Space", repeat: true })
            fireEvent.keyUp(radio, { key: " ", code: "Space" })

            expect(onChange).toHaveBeenCalledExactlyOnceWith(undefined)
        })

        it("se o navegador ainda gerar o clique depois do Espaço, desmarca uma só vez", () => {
            const onChange = vi.fn()
            renderGroup({ allowNone: true, value: "en", onChange })
            const radio = radioAt(1)

            pressSpace(radio)
            fireEvent.click(radio)

            expect(onChange).toHaveBeenCalledExactlyOnceWith(undefined)
        })

        it("com o valor guardado em estado de verdade, o Espaço desmarca e um clique tardio não marca de novo", () => {
            render(<ControlledOptionalGroup initial="en" />)
            const radio = radioAt(1)
            expect(radio.checked).toBe(true)

            pressSpace(radio)
            expect(radios().every((option) => !option.checked)).toBe(true)

            fireEvent.click(radio)
            expect(radios().every((option) => !option.checked)).toBe(true)
        })

        it("com o valor guardado em estado, depois da proteção um clique de mouse volta a marcar e desmarcar", async () => {
            render(<ControlledOptionalGroup initial="en" />)

            pressSpace(radioAt(1))
            await new Promise((resolve) => setTimeout(resolve, 0))
            fireEvent.click(radioAt(1))
            expect(radioAt(1).checked).toBe(true)

            fireEvent.click(radioAt(1))
            expect(radioAt(1).checked).toBe(false)
        })

        it("o clique do mouse feito depois do Espaço ainda desmarca", async () => {
            const onChange = vi.fn()
            renderGroup({ allowNone: true, value: "en", onChange })
            const radio = radioAt(1)

            pressSpace(radio)
            await new Promise((resolve) => setTimeout(resolve, 0))
            fireEvent.click(radio)

            expect(onChange).toHaveBeenCalledTimes(2)
        })

        it("impede a ação nativa do Espaço na opção marcada, para o navegador não repetir a desmarcação", () => {
            renderGroup({ allowNone: true, value: "en", onChange: vi.fn() })

            const notCancelled = fireEvent.keyUp(radioAt(1), { key: " ", code: "Space" })

            expect(notCancelled).toBe(false)
        })

        it("no padrão, Espaço na opção marcada não avisa nada e não muda a ação nativa", () => {
            const onChange = vi.fn()
            renderGroup({ value: "en", onChange })

            fireEvent.keyDown(radioAt(1), { key: " ", code: "Space" })
            const notCancelled = fireEvent.keyUp(radioAt(1), { key: " ", code: "Space" })

            expect(onChange).not.toHaveBeenCalled()
            expect(notCancelled).toBe(true)
        })

        it("com nenhuma permitida, Espaço numa opção não marcada não desmarca nem avisa por conta própria", () => {
            const onChange = vi.fn()
            renderGroup({ allowNone: true, value: "en", onChange })

            pressSpace(radioAt(0))

            expect(onChange).not.toHaveBeenCalled()
        })

        it("outras teclas na opção marcada não desmarcam", () => {
            const onChange = vi.fn()
            renderGroup({ allowNone: true, value: "en", onChange })

            fireEvent.keyUp(radioAt(1), { key: "Enter" })
            fireEvent.keyUp(radioAt(1), { key: "ArrowRight" })

            expect(onChange).not.toHaveBeenCalled()
        })
    })

    it("com nenhuma permitida, clicar noutra opção avisa o valor dela", () => {
        const onChange = vi.fn()
        renderGroup({ allowNone: true, value: "en", onChange })

        fireEvent.click(radioAt(2))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("es")
    })

    it("com nenhuma permitida, clicar numa opção quando nenhuma está marcada avisa o valor dela", () => {
        const onChange = vi.fn()
        renderGroup({ allowNone: true, value: undefined, onChange })

        fireEvent.click(radioAt(0))

        expect(onChange).toHaveBeenCalledExactlyOnceWith("pt")
    })

    it("valor fora da lista deixa nenhuma marcada, sem aviso, e todas as opções ficam acessíveis pelo Tab", () => {
        const onChange = vi.fn()
        renderGroup({ value: "fr", onChange })

        expect(radios().every((radio) => !radio.checked)).toBe(true)
        expect(radios().every((radio) => radio.getAttribute("tabindex") === null)).toBe(true)
        expect(onChange).not.toHaveBeenCalled()
    })

    it("valor ausente no padrão deixa nenhuma marcada, sem aviso", () => {
        const onChange = vi.fn()
        renderGroup({ value: undefined, onChange })

        expect(radios().every((radio) => !radio.checked)).toBe(true)
        expect(onChange).not.toHaveBeenCalled()
    })

    it("desligado, todas as opções ficam desligadas e nenhuma recebe foco", () => {
        renderGroup({ disabled: true })

        for (const radio of radios()) {
            expect(radio.disabled).toBe(true)
            radio.focus()
            expect(document.activeElement).not.toBe(radio)
        }

        expect(screen.getByRole("group", { name: "Idioma" }).hasAttribute("disabled")).toBe(true)
    })

    it("usa o nome recebido nas opções", () => {
        renderGroup({ name: "idioma" })

        expect(radios().every((radio) => radio.name === "idioma")).toBe(true)
    })

    it("dois grupos sem nome escolhido não interferem um no outro", () => {
        const onChangeFirst = vi.fn()
        const onChangeSecond = vi.fn()
        render(
            <>
                <RadioChipGroup legend="Primeiro" options={options} value="pt" onChange={onChangeFirst} />
                <RadioChipGroup legend="Segundo" options={options} value="pt" onChange={onChangeSecond} />
            </>
        )
        const [first, second] = [screen.getByRole("group", { name: "Primeiro" }), screen.getByRole("group", { name: "Segundo" })]
        const nameOf = (group: HTMLElement) => group.querySelector("input")?.name

        expect(nameOf(first)).not.toBe(nameOf(second))
        expect(screen.getAllByRole<HTMLInputElement>("radio").filter((radio) => radio.checked)).toHaveLength(2)

        fireEvent.click(radioAt(1, first))

        expect(onChangeFirst).toHaveBeenCalledExactlyOnceWith("en")
        expect(onChangeSecond).not.toHaveBeenCalled()
    })

    it("acrescenta a classe extra ao grupo e mantém a do kit", () => {
        renderGroup({ className: "extra" })
        const group = screen.getByRole("group", { name: "Idioma" })

        expect(group.classList.contains("uk-radio-chip-group")).toBe(true)
        expect(group.classList.contains("extra")).toBe(true)
    })

    it("não escreve nenhum texto próprio: só aparece o que foi passado", () => {
        const { container } = renderGroup()

        expect(container.textContent).toBe("IdiomaPortuguêsInglêsEspanhol")
    })

    it("com rótulo de opção vazio renderiza sem defesa e a verificação acusa opção sem nome", async () => {
        const { container } = renderGroup({ options: [{ value: "pt", label: "  " }] })

        expect(await runAxe(container)).toContain("label: Form elements must have labels")
    })

    it("recusa legenda, opções ou ação faltando e valor faltando no padrão pela checagem de tipos", () => {
        const complete = { legend: "Idioma", options, value: "pt", onChange: () => {} }

        expectTypeOf(complete).toExtend<Props>()
        const requiredProps: (keyof typeof complete)[] = ["legend", "options", "value", "onChange"]
        for (const missing of requiredProps) {
            expectTypeOf<Omit<typeof complete, typeof missing>>().not.toExtend<Props>()
        }
        expectTypeOf<{ legend: string; options: typeof options; allowNone: true; onChange: () => void }>().toExtend<Props>()
    })

    it("no padrão, o aviso recebe sempre um valor, e com nenhuma permitida pode receber sem valor", () => {
        type Standard = Extract<Props, { allowNone?: false }>
        type Optional = Extract<Props, { allowNone: true }>

        expectTypeOf<Standard["onChange"]>().parameter(0).toEqualTypeOf<string>()
        expectTypeOf<Optional["onChange"]>().parameter(0).toEqualTypeOf<string | undefined>()
    })

    it("não tem violação de acessibilidade com e sem marcada e desligado", async () => {
        const { container, rerender } = renderGroup()
        expect(await runAxe(container)).toEqual([])

        rerender(<RadioChipGroup legend="Idioma" options={options} allowNone onChange={vi.fn()} />)
        expect(await runAxe(container)).toEqual([])

        rerender(<RadioChipGroup legend="Idioma" options={options} value="en" disabled onChange={vi.fn()} />)
        expect(await runAxe(container)).toEqual([])
    })
})
