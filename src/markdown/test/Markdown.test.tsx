import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Markdown from "../Markdown.tsx"
import runAxe from "../../testing/runAxe.ts"

const renderMarkdown = (content: string) => render(<Markdown content={content} />)

const TABLE = "| Nome | Idade | Cidade |\n| :--- | :---: | ---: |\n| Ana | 30 | Recife |\n| Bia | 25 | Natal |"

describe("Markdown", () => {
    it("mostra o documento dentro de um elemento com a classe do kit", () => {
        const { container } = renderMarkdown("Olá **mundo**")

        const root = container.firstElementChild
        expect(root?.classList.contains("uk-markdown")).toBe(true)
        expect(root?.querySelector("strong")?.textContent).toBe("mundo")
    })

    it("mostra o documento vazio sem erro quando o texto está vazio", () => {
        const { container } = renderMarkdown("")

        expect(container.querySelector(".uk-markdown")).toBeTruthy()
        expect(container.querySelector(".uk-markdown")?.textContent).toBe("")
    })

    it("mostra a tabela do GitHub com cabeçalho, linhas e alinhamento de colunas", () => {
        const { container } = renderMarkdown(TABLE)

        const headers = [...container.querySelectorAll("thead th")]
        const rows = [...container.querySelectorAll("tbody tr")]
        expect(headers.map((header) => header.textContent)).toEqual(["Nome", "Idade", "Cidade"])
        expect(rows).toHaveLength(2)
        expect(headers.map((header) => (header as HTMLElement).style.textAlign)).toEqual(["left", "center", "right"])
        expect([...rows[0]!.querySelectorAll("td")].map((cell) => cell.textContent)).toEqual(["Ana", "30", "Recife"])
    })

    it("dá uma âncora a cada título, criada a partir do texto, e mantém os acentos", () => {
        const { container } = renderMarkdown("# Como instalar\n\n## Configuração")

        expect(container.querySelector("h1")?.id).toBe("como-instalar")
        expect(container.querySelector("h2")?.id).toBe("configuração")
    })

    it("liga cada título a ele mesmo por um link que o teclado alcança", () => {
        const { container } = renderMarkdown("# Como instalar")

        const anchor = container.querySelector("h1 a")
        expect(anchor?.getAttribute("href")).toBe("#como-instalar")
        expect(anchor?.textContent).toBe("Como instalar")
        expect(anchor?.getAttribute("tabindex")).toBeNull()
    })

    it("dá âncoras diferentes a títulos com o mesmo texto", () => {
        const { container } = renderMarkdown("## Uso\n\n## Uso")

        expect([...container.querySelectorAll("h2")].map((heading) => heading.id)).toEqual(["uso", "uso-1"])
    })

    it("marca as partes do código de linguagem conhecida com classes do kit", () => {
        const { container } = renderMarkdown("```ts\nconst total: number = 1\n```")

        const marked = [...container.querySelectorAll("pre code span")]
        expect(marked.length).toBeGreaterThan(0)
        expect(marked.every((part) => [...part.classList].every((name) => name.startsWith("uk-code-")))).toBe(true)
        expect(container.querySelector("pre code")?.textContent).toBe("const total: number = 1\n")
    })

    it("mostra o código sem linguagem como texto simples dentro do bloco", () => {
        const { container } = renderMarkdown("```\nconst total = 1\n```")

        expect(container.querySelectorAll("pre code span")).toHaveLength(0)
        expect(container.querySelector("pre code")?.textContent).toBe("const total = 1\n")
    })

    it("mostra o código de linguagem desconhecida como texto simples, sem quebrar o resto do texto", () => {
        const { container } = renderMarkdown("```linguagem-que-nao-existe\nabc 123\n```\n\nDepois do código")

        expect(container.querySelectorAll("pre code span")).toHaveLength(0)
        expect(container.querySelector("pre code")?.textContent).toBe("abc 123\n")
        expect(screen.getByText("Depois do código")).toBeTruthy()
    })

    it("mantém o endereço de link permitido", () => {
        const { container } = renderMarkdown("[a](https://a.com) [b](mailto:a@b.com) [c](./guia) [d](#uso)")

        expect([...container.querySelectorAll("a")].map((link) => link.getAttribute("href"))).toEqual(["https://a.com", "mailto:a@b.com", "./guia", "#uso"])
    })

    it("mostra o link descartado como texto comum, sem endereço", () => {
        const { container } = renderMarkdown("[clique aqui](javascript:alert(1))")

        expect(container.querySelector("a")).toBeNull()
        expect(container.querySelector("p")?.textContent).toBe("clique aqui")
    })

    it("descarta o link de outro site sem protocolo", () => {
        const { container } = renderMarkdown("[x](//host/x)")

        expect(container.querySelector("a")).toBeNull()
        expect(container.querySelector("p")?.textContent).toBe("x")
    })

    it("descarta o formato perigoso escrito com códigos de caractere", () => {
        const { container } = renderMarkdown("[x](&#106;avascript:alert(1)) [y](&#x6A;avascript:alert(1))")

        expect(container.querySelector("a")).toBeNull()
        expect(container.querySelector("p")?.textContent).toBe("x y")
    })

    it("descarta o link com endereço vazio", () => {
        const { container } = renderMarkdown("[x](<>)")

        expect(container.querySelector("a")).toBeNull()
    })

    it("mantém a imagem com endereço permitido", () => {
        const { container } = renderMarkdown("![logo](https://a.com/x.png) ![local](./x.png)")

        expect([...container.querySelectorAll("img")].map((image) => image.getAttribute("src"))).toEqual(["https://a.com/x.png", "./x.png"])
    })

    it("não mostra a imagem com endereço descartado", () => {
        const { container } = renderMarkdown("![a](data:image/png;base64,AAAA) ![b](mailto:a@b.com) ![c](//host/x.png) ![d](javascript:alert(1))")

        expect(container.querySelector("img")).toBeNull()
        expect(container.textContent).not.toContain("javascript")
    })

    it("não mostra HTML escrito no meio do texto", () => {
        const { container } = renderMarkdown("Antes <script>alert(1)</script> <img src=x onerror=alert(1)> <b>negrito</b> depois")

        expect(container.querySelector("script")).toBeNull()
        expect(container.querySelector("img")).toBeNull()
        expect(container.querySelector("b")).toBeNull()
        expect(container.innerHTML).not.toContain("onerror")
    })

    it("não tem violações de acessibilidade com tabela, título, link e código", async () => {
        const { container } = renderMarkdown(`# Título\n\nTexto com [link](https://a.com).\n\n${TABLE}\n\n\`\`\`ts\nconst a = 1\n\`\`\``)

        expect(await runAxe(container)).toEqual([])
    })
})
