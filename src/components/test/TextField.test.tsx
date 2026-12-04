import { createRef } from "react"
import type { ComponentProps } from "react"
import { assert, describe, it, expect, expectTypeOf, vi } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import TextField from "../TextField.tsx"
import runAxe from "../../testing/runAxe.ts"

const description = (element: HTMLElement): string =>
    (element.getAttribute("aria-describedby") ?? "")
        .split(" ")
        .filter(Boolean)
        .map((id) => document.getElementById(id)?.textContent ?? "")
        .join(" ")

describe("TextField", () => {
    it("com só o rótulo é um campo de uma linha do tipo texto, sem mensagem e sem marca de inválido", () => {
        const { container } = render(<TextField label="Nome" />)
        const field = screen.getByLabelText("Nome")

        expect(field.tagName).toBe("INPUT")
        expect(field.getAttribute("type")).toBe("text")
        expect(field.getAttribute("aria-invalid")).toBeNull()
        expect(field.getAttribute("aria-describedby")).toBeNull()
        expect(container.querySelector(".uk-text-field__message")).toBeNull()
        expect(container.textContent).toBe("Nome")
    })

    it("mostra a área de texto com 4 linhas por padrão e com o número de linhas pedido", () => {
        const { rerender } = render(<TextField label="Mensagem" multiline />)

        expect(screen.getByLabelText("Mensagem").tagName).toBe("TEXTAREA")
        expect(screen.getByLabelText("Mensagem").getAttribute("rows")).toBe("4")

        rerender(<TextField label="Mensagem" multiline rows={6} />)

        expect(screen.getByLabelText("Mensagem").getAttribute("rows")).toBe("6")
    })

    it.each([
        [0, "1"],
        [-3, "1"],
        [1, "1"],
        [2.5, "2"],
        [0.5, "1"],
        [Number.NaN, "4"],
        [Number.POSITIVE_INFINITY, "4"]
    ])("com %s linhas a área de texto mostra %s", (rows, expected) => {
        render(<TextField label="Mensagem" multiline rows={rows} />)

        expect(screen.getByLabelText("Mensagem").getAttribute("rows")).toBe(expected)
    })

    it.each([
        [0.5, "1"],
        [0.9, "1"],
        [1.9, "1"],
        [2.9, "2"]
    ])("com %s linhas usa a parte inteira e o mínimo, sem arredondar para cima (%s)", (rows, expected) => {
        render(<TextField label="Mensagem" multiline rows={rows} />)

        expect(screen.getByLabelText("Mensagem").getAttribute("rows")).toBe(expected)
    })

    it("o campo de uma linha não recebe número de linhas mesmo que ele seja informado", () => {
        render(<TextField label="Nome" rows={3} />)

        expect(screen.getByLabelText("Nome").hasAttribute("rows")).toBe(false)
    })

    it("repassa os atributos de campo e chama as ações", () => {
        const onChange = vi.fn()
        const onBlur = vi.fn()
        render(
            <TextField
                label="E-mail"
                name="email"
                defaultValue="a@b.c"
                placeholder="voce@exemplo.com"
                maxLength={30}
                autoComplete="email"
                inputMode="email"
                type="email"
                disabled
                onChange={onChange}
                onBlur={onBlur}
            />
        )
        const field = screen.getByLabelText("E-mail")
        assert.instanceOf(field, HTMLInputElement)

        expect(field.name).toBe("email")
        expect(field.value).toBe("a@b.c")
        expect(field.placeholder).toBe("voce@exemplo.com")
        expect(field.maxLength).toBe(30)
        expect(field.getAttribute("autocomplete")).toBe("email")
        expect(field.getAttribute("inputmode")).toBe("email")
        expect(field.type).toBe("email")
        expect(field.disabled).toBe(true)
    })

    it("chama a ação de mudança e a de saída do campo", () => {
        const onChange = vi.fn()
        const onBlur = vi.fn()
        render(<TextField label="Nome" value="" onChange={onChange} onBlur={onBlur} />)
        const field = screen.getByLabelText("Nome")

        fireEvent.change(field, { target: { value: "Ana" } })
        fireEvent.blur(field)

        expect(onChange).toHaveBeenCalledTimes(1)
        expect(onBlur).toHaveBeenCalledTimes(1)
    })

    it("mostra a dica quando não há erro e ela descreve o campo", () => {
        render(<TextField label="Nome" hint="Como devo te chamar" />)

        expect(description(screen.getByLabelText("Nome"))).toBe("Como devo te chamar")
    })

    it("dica vazia sem erro se comporta como sem dica", () => {
        const { container } = render(<TextField label="Nome" hint="" />)

        expect(container.querySelector(".uk-text-field__message")).toBeNull()
        expect(screen.getByLabelText("Nome").getAttribute("aria-describedby")).toBeNull()
    })

    it("com erro o campo fica inválido, descrito pela mensagem, anunciada como alerta, e a dica some", () => {
        render(<TextField label="Nome" hint="Como devo te chamar" error="Informe o nome" />)
        const field = screen.getByLabelText("Nome")

        expect(field.getAttribute("aria-invalid")).toBe("true")
        expect(description(field)).toBe("Informe o nome")
        expect(screen.getByRole("alert").textContent).toBe("Informe o nome")
        expect(screen.queryByText("Como devo te chamar")).toBeNull()
    })

    it("com o anúncio desligado a mensagem descreve o campo sem ser alerta", () => {
        render(<TextField label="Nome" error="Informe o nome" announceError={false} />)

        expect(screen.queryByRole("alert")).toBeNull()
        expect(description(screen.getByLabelText("Nome"))).toBe("Informe o nome")
    })

    it("erro vazio se comporta como sem erro", () => {
        render(<TextField label="Nome" hint="Dica" error="" />)
        const field = screen.getByLabelText("Nome")

        expect(field.getAttribute("aria-invalid")).toBeNull()
        expect(description(field)).toBe("Dica")
        expect(screen.queryByRole("alert")).toBeNull()
    })

    it.each(["  ", "\t\n ", "\n"])("erro só com espaços em branco se comporta como sem erro", (error) => {
        const { container } = render(<TextField label="Nome" hint="Dica" error={error} />)
        const field = screen.getByLabelText("Nome")

        expect(field.getAttribute("aria-invalid")).toBeNull()
        expect(field.classList.contains("uk-text-field__control--invalid")).toBe(false)
        expect(description(field)).toBe("Dica")
        expect(screen.queryByRole("alert")).toBeNull()
        expect(container.querySelector("svg")).toBeNull()
    })

    it("erro só com espaços e sem dica não cria mensagem", () => {
        const { container } = render(<TextField label="Nome" error="  " />)

        expect(container.querySelector(".uk-text-field__message")).toBeNull()
        expect(screen.getByLabelText("Nome").getAttribute("aria-describedby")).toBeNull()
    })

    it("erro com texto e espaços ao redor continua sendo erro", () => {
        const { container } = render(<TextField label="Nome" error="  Informe o nome  " />)

        expect(screen.getByLabelText("Nome").getAttribute("aria-invalid")).toBe("true")
        expect(screen.getByRole("alert").textContent).toBe("  Informe o nome  ")
        expect(container.querySelector("svg")).not.toBeNull()
    })

    it("dica só com espaços se comporta como sem dica", () => {
        const { container } = render(<TextField label="Nome" hint="  " />)

        expect(container.querySelector(".uk-text-field__message")).toBeNull()
        expect(screen.getByLabelText("Nome").getAttribute("aria-describedby")).toBeNull()
    })

    it("com espaço reservado e erro só com espaços reserva a área vazia", () => {
        const { container } = render(<TextField label="Nome" error="  " reserveMessageSpace />)
        const message = container.querySelector(".uk-text-field__message")

        assert.isNotNull(message)
        expect(message.childElementCount).toBe(0)
    })

    it("não foca o campo quando o erro passa de ausente para só espaços", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError />)

        rerender(<TextField label="Nome" focusOnError error="  " />)

        expect(document.activeElement).not.toBe(screen.getByLabelText("Nome"))
    })

    it("foca o campo quando o erro passa de só espaços para texto real", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError error="  " />)

        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)

        expect(document.activeElement).toBe(screen.getByLabelText("Nome"))
    })

    it("não muda o foco quando o erro passa de texto real para só espaços", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError error="Informe o nome" />)
        const outside = document.createElement("button")
        document.body.appendChild(outside)
        try {
            outside.focus()

            rerender(<TextField label="Nome" focusOnError error="  " />)

            expect(document.activeElement).toBe(outside)
        } finally {
            outside.remove()
        }
    })

    it("a descrição extra vem junto com a da mensagem", () => {
        render(
            <>
                <TextField label="Mensagem" describedBy="counter" />
                <TextField label="Outro" error="Erro" describedBy="counter" />
                <p id="counter">0 de 500</p>
            </>
        )

        expect(description(screen.getByLabelText("Mensagem"))).toBe("0 de 500")
        expect(description(screen.getByLabelText("Outro"))).toBe("Erro 0 de 500")
    })

    it("obrigatório marca o campo e o nome acessível é só o rótulo", () => {
        render(<TextField label="Nome" required />)
        const field = screen.getByLabelText("Nome")

        expect(field.getAttribute("aria-required")).toBe("true")
        expect(field.hasAttribute("required")).toBe(false)
        expect(document.querySelector(".uk-text-field__label--required")?.textContent).toBe("Nome")
    })

    it("reserva o espaço da mensagem quando pedido e não há mensagem", () => {
        const { container } = render(<TextField label="Nome" reserveMessageSpace />)
        const message = container.querySelector(".uk-text-field__message")

        expect(message).toBeTruthy()
        expect(message?.textContent).toBe("")
    })

    it("mostra o complemento do rótulo na linha do rótulo, fora do nome acessível", () => {
        render(<TextField label="Mensagem" labelAddon={<span>600 restantes</span>} />)

        expect(screen.getByLabelText("Mensagem")).toBeTruthy()
        expect(screen.getByText("600 restantes").parentElement).toBe(screen.getByText("Mensagem").parentElement)
    })

    it("entrega o campo de uma e de várias linhas pela referência", () => {
        const inputRef = createRef<HTMLInputElement | HTMLTextAreaElement>()
        const { rerender } = render(<TextField label="Nome" inputRef={inputRef} />)

        expect(inputRef.current).toBe(screen.getByLabelText("Nome"))

        rerender(<TextField label="Nome" multiline inputRef={inputRef} />)

        expect(inputRef.current).toBe(screen.getByLabelText("Nome"))
        expect(inputRef.current?.tagName).toBe("TEXTAREA")
    })

    it("entrega o campo pela referência em forma de função, também na troca para várias linhas", () => {
        const inputRef = vi.fn()
        const { rerender } = render(<TextField label="Nome" inputRef={inputRef} />)

        expect(inputRef).toHaveBeenLastCalledWith(screen.getByLabelText("Nome"))
        expect(screen.getByLabelText("Nome").tagName).toBe("INPUT")

        rerender(<TextField label="Nome" multiline inputRef={inputRef} />)

        expect(inputRef).toHaveBeenLastCalledWith(screen.getByLabelText("Nome"))
        expect(screen.getByLabelText("Nome").tagName).toBe("TEXTAREA")
    })

    it("avisa a referência em forma de função quando o campo sai da tela", () => {
        const inputRef = vi.fn()
        const { unmount } = render(<TextField label="Nome" inputRef={inputRef} />)

        unmount()

        expect(inputRef).toHaveBeenLastCalledWith(null)
    })

    it("executa a rotina de limpeza devolvida pela referência em forma de função", () => {
        const cleanup = vi.fn()
        const inputRef = vi.fn(() => cleanup)
        const { unmount } = render(<TextField label="Nome" inputRef={inputRef} />)

        expect(cleanup).not.toHaveBeenCalled()

        unmount()

        expect(cleanup).toHaveBeenCalledTimes(1)
        expect(inputRef).toHaveBeenCalledTimes(1)
    })

    it("foca o campo quando o erro aparece, com a referência em forma de função", () => {
        const inputRef = vi.fn()
        const { rerender } = render(<TextField label="Nome" focusOnError inputRef={inputRef} />)

        rerender(<TextField label="Nome" focusOnError inputRef={inputRef} error="Informe o nome" />)

        expect(document.activeElement).toBe(screen.getByLabelText("Nome"))
    })

    it("foca o campo quando o erro aparece, com rotina de limpeza na referência", () => {
        const inputRef = vi.fn(() => () => {})
        const { rerender } = render(<TextField label="Nome" focusOnError inputRef={inputRef} />)

        rerender(<TextField label="Nome" focusOnError inputRef={inputRef} error="Informe o nome" />)

        expect(document.activeElement).toBe(screen.getByLabelText("Nome"))
    })

    it("aceita referência de objeto ou de função para um campo de uma linha, de várias ou nenhuma", () => {
        type Props = ComponentProps<typeof TextField>

        expectTypeOf<{ label: string; inputRef: ReturnType<typeof createRef<HTMLInputElement>> }>().toExtend<Props>()
        expectTypeOf<{
            label: string
            inputRef: ReturnType<typeof createRef<HTMLInputElement | HTMLTextAreaElement>>
        }>().toExtend<Props>()
        expectTypeOf<{ label: string; inputRef: (element: HTMLInputElement | null) => void }>().toExtend<Props>()
        expectTypeOf<{ label: string; inputRef: (element: HTMLTextAreaElement | null) => void }>().toExtend<Props>()
        expectTypeOf<{ label: string; inputRef: null }>().toExtend<Props>()
        expectTypeOf<{ label: string }>().toExtend<Props>()
    })

    it("não foca o campo com erro quando a opção está desligada", () => {
        const { rerender } = render(<TextField label="Nome" />)

        rerender(<TextField label="Nome" error="Informe o nome" />)

        expect(document.activeElement).not.toBe(screen.getByLabelText("Nome"))
    })

    it("foca o campo quando o erro passa de vazio para preenchido com a opção ligada", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError />)

        expect(document.activeElement).not.toBe(screen.getByLabelText("Nome"))

        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)

        expect(document.activeElement).toBe(screen.getByLabelText("Nome"))
    })

    it("foca também quando o erro passa de texto vazio para preenchido", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError error="" />)

        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)

        expect(document.activeElement).toBe(screen.getByLabelText("Nome"))
    })

    it("não volta o foco ao campo quando o mesmo erro é renderizado de novo", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError />)
        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)
        const outside = document.createElement("button")
        document.body.appendChild(outside)
        outside.focus()

        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)

        expect(document.activeElement).toBe(outside)
        outside.remove()
    })

    it("não muda o foco quando o erro passa a ser texto vazio", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError error="Informe o nome" />)
        const outside = document.createElement("button")
        document.body.appendChild(outside)
        outside.focus()

        rerender(<TextField label="Nome" focusOnError error="" />)

        expect(document.activeElement).toBe(outside)
        outside.remove()
    })

    it("não muda o foco quando o campo já nasce com erro", () => {
        render(<TextField label="Nome" focusOnError error="Informe o nome" />)

        expect(document.activeElement).not.toBe(screen.getByLabelText("Nome"))
    })

    it("não muda o foco quando o texto do erro troca de um para outro", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError error="Informe o nome" />)

        rerender(<TextField label="Nome" focusOnError error="Nome curto demais" />)

        expect(document.activeElement).not.toBe(screen.getByLabelText("Nome"))
    })

    it("não muda o foco quando a opção é ligada com um erro já presente", () => {
        const { rerender } = render(<TextField label="Nome" error="Informe o nome" />)

        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)

        expect(document.activeElement).not.toBe(screen.getByLabelText("Nome"))
    })

    it("não devolve o foco ao campo quando o erro troca depois de ter focado o primeiro erro", () => {
        const { rerender } = render(<TextField label="Nome" focusOnError />)
        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)
        const outside = document.createElement("button")
        document.body.appendChild(outside)
        outside.focus()

        rerender(<TextField label="Nome" focusOnError error="Nome curto demais" />)

        expect(document.activeElement).toBe(outside)
        outside.remove()
    })

    it("não muda o foco quando a opção é ligada com o mesmo erro que apareceu com ela desligada", () => {
        const { rerender } = render(<TextField label="Nome" />)
        rerender(<TextField label="Nome" error="Informe o nome" />)
        const outside = document.createElement("button")
        document.body.appendChild(outside)
        outside.focus()

        rerender(<TextField label="Nome" focusOnError error="Informe o nome" />)

        expect(document.activeElement).toBe(outside)
        outside.remove()
    })

    it("exige o rótulo", () => {
        expectTypeOf<{ label: string }>().toExtend<ComponentProps<typeof TextField>>()
        expectTypeOf<{}>().not.toExtend<ComponentProps<typeof TextField>>()
    })

    it("não tem violações de acessibilidade com dica, com erro, obrigatório e de várias linhas", async () => {
        const { container } = render(
            <>
                <TextField label="Nome" hint="Como devo te chamar" />
                <TextField label="E-mail" error="Informe o e-mail" required />
                <TextField label="Mensagem" multiline reserveMessageSpace />
            </>
        )

        expect(await runAxe(container)).toEqual([])
    })
})
