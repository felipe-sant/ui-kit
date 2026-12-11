import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import Markdown from "../Markdown.tsx"
import runAxe from "../../testing/runAxe.ts"

const renderMarkdown = (content: string, labels: { tableLabel?: string; codeLabel?: string } = {}) => render(<Markdown content={content} {...labels} />)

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

        const headers = [...container.querySelectorAll<HTMLElement>("thead th")]
        const rows = [...container.querySelectorAll("tbody tr")]
        expect(headers.map((header) => header.textContent)).toEqual(["Nome", "Idade", "Cidade"])
        expect(rows).toHaveLength(2)
        expect(headers.map((header) => header.style.textAlign)).toEqual(["left", "center", "right"])
        expect([...(rows[0]?.querySelectorAll("td") ?? [])].map((cell) => cell.textContent)).toEqual(["Ana", "30", "Recife"])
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

    it("dá o prefixo do kit também às classes de realce que o realce deixa sem prefixo", () => {
        const { container } = renderMarkdown("```ts\nclass Pessoa {}\nfunction falar() {}\n```")

        const names = [...container.querySelectorAll("pre code span")].flatMap((part) => [...part.classList])
        expect(names).toContain("uk-code-class_")
        expect(names).toContain("uk-code-function_")
        expect(names.filter((name) => !name.startsWith("uk-code-"))).toEqual([])
    })

    const classesOf = (container: HTMLElement, text: string): string[] =>
        [...container.querySelectorAll("pre code span")].filter((part) => part.textContent === text).flatMap((part) => [...part.classList])

    it("mostra em cor de texto os parâmetros e os campos de método de classe", () => {
        const { container } = renderMarkdown("```ts\nclass Pessoa {\n  nome: string = 'a'\n  falar(texto: string, vezes: number) {}\n}\n```")

        for (const name of ["nome", "texto", "vezes"]) {
            expect(classesOf(container, name)).not.toContain("uk-code-attr")
            expect(classesOf(container, name)).toContain("uk-code-variable")
        }
    })

    it("mantém o parâmetro de função comum como estava", () => {
        const { container } = renderMarkdown("```ts\nfunction somar(a: number, b) {}\n```")

        expect(classesOf(container, "a: number, b")).toContain("uk-code-params")
    })

    it("mantém o atributo de verdade em cor de tipo", () => {
        const { container } = renderMarkdown('```html\n<a href="x">y</a>\n```')

        expect(classesOf(container, "href")).toContain("uk-code-attr")
    })

    it("mostra os tipos primitivos em cor de tipo", () => {
        const { container } = renderMarkdown("```ts\nconst a: string = 'x'\nconst b: number = 1\n```")

        for (const name of ["string", "number"]) {
            expect(classesOf(container, name)).toContain("uk-code-type")
            expect(classesOf(container, name)).not.toContain("uk-code-built_in")
        }
    })

    it("mantém função e objeto global em cor de palavra-chave", () => {
        const { container } = renderMarkdown("```js\nconst a = parseInt('1')\n```\n\n```python\nprint(len(x))\n```")

        expect(classesOf(container, "parseInt")).toContain("uk-code-built_in")
        expect(classesOf(container, "print")).toContain("uk-code-built_in")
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

    const backslashAddresses: [string, string][] = [
        ["começa com uma barra invertida", "[x](\\\\evil.example)"],
        ["começa com duas barras invertidas", "[x](\\\\\\\\host)"],
        ["começa com barra e barra invertida", "[x](/\\\\host)"],
        ["começa com barra invertida e barra", "[x](\\\\/host)"]
    ]

    for (const [description, source] of backslashAddresses) {
        it(`mostra como texto comum o link cujo endereço ${description}`, () => {
            const { container } = renderMarkdown(source)

            expect(container.querySelector("a")).toBeNull()
            expect(container.querySelector("p")?.textContent).toBe("x")
        })
    }

    it("aceita como caminho do próprio site o endereço escrito com barra invertida antes da barra", () => {
        const { container } = renderMarkdown("[x](\\/host)")

        expect(container.querySelector("a")?.getAttribute("href")).toBe("/host")
    })

    for (const tag of ["script", "style", "iframe", "object", "embed", "noscript", "template", "textarea", "title", "xmp", "noembed", "noframes"]) {
        it(`esconde tudo dali até o fim quando ${tag} não fecha`, () => {
            const { container } = renderMarkdown(`antes <${tag}>alert(1) depois`)

            expect(container.querySelector("p")?.textContent?.trim()).toBe("antes")
            expect(container.querySelector(tag)).toBeNull()
        })
    }

    it("esconde o texto depois de script sem fechar escrito em bloco próprio", () => {
        const { container } = renderMarkdown("antes\n\n<script>\nalert(1)\n\ndepois")

        expect(container.textContent).not.toContain("alert")
        expect(container.textContent).not.toContain("depois")
        expect(container.textContent).toContain("antes")
    })

    it("não mostra a imagem cujo endereço começa com barra invertida", () => {
        const { container } = renderMarkdown("![x](\\\\evil.example/x.png)")

        expect(container.querySelector("img")).toBeNull()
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

    for (const tag of ["script", "style", "iframe", "object", "embed", "noscript", "template", "textarea", "title", "xmp", "noembed", "noframes"]) {
        it(`some por inteiro o conteúdo de ${tag} no meio do texto`, () => {
            const { container } = renderMarkdown(`Antes <${tag}>window.__xss=1</${tag}> meio depois`)

            expect(container.querySelector("p")?.textContent?.replace(/\s+/g, " ")).toBe("Antes meio depois")
            expect(container.innerHTML).not.toContain("__xss")
            expect(container.querySelector(tag)).toBeNull()
        })
    }

    it("some por inteiro o script em bloco próprio", () => {
        const { container } = renderMarkdown("Antes\n\n<script>\nwindow.__xss=1\n</script>\n\nDepois")

        expect(container.textContent).not.toContain("__xss")
        expect(container.textContent?.replace(/\s+/g, " ")).toBe("Antes Depois")
        expect(container.querySelector("script")).toBeNull()
    })

    it("some o conteúdo de script em maiúsculas e com atributos", () => {
        const { container } = renderMarkdown('Antes <SCRIPT src="x" type="a">window.__xss=1</SCRIPT> depois')

        expect(container.innerHTML).not.toContain("__xss")
        expect(container.querySelector("script")).toBeNull()
    })

    const visibleText = (container: HTMLElement): string | undefined => container.querySelector("p")?.textContent?.replace(/\s+/g, " ").trim()

    it("some o conteúdo quando a marcação de fechamento tem espaço antes do sinal de maior", () => {
        const { container } = renderMarkdown("Antes <script>window.__xss=1</script > depois")

        expect(visibleText(container)).toBe("Antes depois")
    })

    it("mantém o texto de uma marcação cujo nome só começa igual ao de script", () => {
        const { container } = renderMarkdown("Antes <scriptx>visível</scriptx> depois")

        expect(visibleText(container)).toBe("Antes visível depois")
    })

    it("só termina o conteúdo escondido na marcação de fechamento do mesmo nome", () => {
        const { container } = renderMarkdown("Antes <script>um</style>dois</script> depois")

        expect(visibleText(container)).toBe("Antes depois")
    })

    it("não esconde o que vem depois de uma marcação autofechada", () => {
        const { container } = renderMarkdown("Antes <script/> meio <style /> depois")

        expect(visibleText(container)).toBe("Antes meio depois")
    })

    for (const tag of ["script", "style", "iframe", "object"]) {
        for (const quote of ['"', "'"]) {
            it(`não encerra a abertura de ${tag} com o sinal de maior entre aspas ${quote}`, () => {
                const { container } = renderMarkdown(`Antes <${tag} data-x=${quote}>${quote}>S3</${tag}> depois`)

                expect(container.querySelector("p")?.textContent?.replace(/\s+/g, " ").trim()).toBe("Antes depois")
                expect(container.innerHTML).not.toContain("S3")
            })
        }
    }

    it("mostra o texto alternativo da imagem sem a marcação e sem o conteúdo do script", () => {
        const { container } = renderMarkdown("![a <script>S</script> b](./x.png)")

        const alternative = container.querySelector("img")?.getAttribute("alt")
        expect(alternative).toBe("a b")
        expect(container.innerHTML).not.toContain("script")
    })

    it("mostra o texto alternativo da imagem de referência sem a marcação", () => {
        const { container } = renderMarkdown("![a <b>x</b> <style>S</style> b][r]\n\n[r]: ./x.png")

        expect(container.querySelector("img")?.getAttribute("alt")).toBe("a x b")
    })

    it("não envolve na âncora o título que já tem link, e mantém o id", () => {
        const { container } = renderMarkdown("# Veja [docs](https://a.com)")

        const heading = container.querySelector("h1")
        expect(heading?.id).toBe("veja-docs")
        expect(container.querySelectorAll("a")).toHaveLength(1)
        expect(heading?.querySelector("a")?.getAttribute("href")).toBe("https://a.com")
        expect(heading?.querySelector("a a")).toBeNull()
    })

    for (const source of ["# [docs](https://a.com) no começo", "# antes [docs](https://a.com) no meio", "# no fim [docs](https://a.com)", "# **forte [docs](https://a.com)**"]) {
        it(`não põe link dentro de link no título ${source}`, () => {
            const { container } = renderMarkdown(source)

            expect(container.querySelectorAll("a")).toHaveLength(1)
            expect(container.querySelector("a a")).toBeNull()
            expect(container.querySelector("a")?.getAttribute("href")).toBe("https://a.com")
        })
    }

    it("mantém o título sem link envolvido pela âncora", () => {
        const { container } = renderMarkdown("# Veja docs")

        const anchor = container.querySelector("h1 > a")
        expect(anchor?.getAttribute("href")).toBe("#veja-docs")
        expect(anchor?.textContent).toBe("Veja docs")
    })

    it("não cria seção de notas de rodapé e mostra a nota como texto comum", () => {
        const { container } = renderMarkdown("# Título[^1]\n\n[^1]: nota")

        const html = container.innerHTML
        expect(container.textContent).toContain("[^1]")
        expect(container.textContent).toContain("nota")
        for (const forbidden of ["Footnotes", "Back to reference", "sr-only", "footnotes", "data-footnote-backref", "section"]) {
            expect(html).not.toContain(forbidden)
        }
    })

    it("continua mostrando tabela, tachado e lista de tarefas do GFM", () => {
        const { container } = renderMarkdown(`${TABLE}\n\n~~fora~~\n\n- [x] feito`)

        expect(container.querySelector("table")).toBeTruthy()
        expect(container.querySelector("del")?.textContent).toBe("fora")
        expect(container.querySelector<HTMLInputElement>("input[type=checkbox]")?.checked).toBe(true)
    })

    it("mostra o texto alternativo da imagem sem comentário de HTML", () => {
        const { container } = renderMarkdown("![a <!-- c --> b](./x.png)")

        const alternative = container.querySelector("img")?.getAttribute("alt")
        expect(alternative).toBe("a b")
    })

    it("mantém o texto interno das demais marcações", () => {
        const { container } = renderMarkdown("Antes <b>negrito</b> depois")

        expect(container.querySelector("p")?.textContent).toBe("Antes negrito depois")
        expect(container.querySelector("b")).toBeNull()
    })

    it("não mostra HTML escrito no meio do texto", () => {
        const { container } = renderMarkdown("Antes <script>alert(1)</script> <img src=x onerror=alert(1)> <b>negrito</b> depois")

        expect(container.querySelector("script")).toBeNull()
        expect(container.querySelector("img")).toBeNull()
        expect(container.querySelector("b")).toBeNull()
        expect(container.innerHTML).not.toContain("onerror")
    })

    it("põe cada tabela dentro de um contêiner que o teclado alcança", () => {
        const { container } = renderMarkdown(`${TABLE}\n\nTexto\n\n${TABLE}`)

        const wrappers = [...container.querySelectorAll(".uk-markdown__table")]
        expect(wrappers).toHaveLength(2)
        for (const wrapper of wrappers) {
            expect(wrapper.tagName).toBe("DIV")
            expect(wrapper.getAttribute("tabindex")).toBe("0")
            expect(wrapper.firstElementChild?.tagName).toBe("TABLE")
        }
    })

    it("deixa o bloco de código alcançável pelo teclado", () => {
        const { container } = renderMarkdown("```ts\nconst a = 1\n```")

        expect(container.querySelector("pre")?.getAttribute("tabindex")).toBe("0")
    })

    it("não põe rótulo nem papel na tabela e no bloco de código quando nenhum rótulo é pedido", () => {
        const { container } = renderMarkdown(`${TABLE}\n\n\`\`\`ts\nconst a = 1\n\`\`\``)

        for (const scrollable of [container.querySelector(".uk-markdown__table"), container.querySelector("pre")]) {
            expect(scrollable?.getAttribute("aria-label")).toBeNull()
            expect(scrollable?.getAttribute("role")).toBeNull()
        }
    })

    it("rotula a tabela e o bloco de código como regiões quando os rótulos são pedidos", () => {
        const { container } = renderMarkdown(`${TABLE}\n\n\`\`\`ts\nconst a = 1\n\`\`\``, { tableLabel: "Tabela de preços", codeLabel: "Exemplo de código" })

        const table = container.querySelector(".uk-markdown__table")
        const code = container.querySelector("pre")
        expect(table?.getAttribute("role")).toBe("region")
        expect(table?.getAttribute("aria-label")).toBe("Tabela de preços")
        expect(code?.getAttribute("role")).toBe("region")
        expect(code?.getAttribute("aria-label")).toBe("Exemplo de código")
    })

    it("não tem violações de acessibilidade com os rótulos pedidos", async () => {
        const { container } = renderMarkdown(`${TABLE}\n\n\`\`\`ts\nconst a = 1\n\`\`\``, { tableLabel: "Tabela de preços", codeLabel: "Exemplo de código" })

        expect(await runAxe(container)).toEqual([])
    })

    it("não tem violações de acessibilidade com tabela, título, link e código", async () => {
        const { container } = renderMarkdown(`# Título\n\nTexto com [link](https://a.com).\n\n${TABLE}\n\n\`\`\`ts\nconst a = 1\n\`\`\``)

        expect(await runAxe(container)).toEqual([])
    })
})
