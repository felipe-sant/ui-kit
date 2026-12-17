import { renderToString } from "react-dom/server"
import { act, fireEvent, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import runAxe from "../../testing/runAxe.ts"
import buildCatalogHtml from "../buildCatalogHtml.ts"
import type ComponentSample from "../ComponentSample.ts"
import componentSamples from "../componentSamples.tsx"
import hydrateComponentSamples from "../hydrateComponentSamples.tsx"

const hydrateSample = async (name: string) => {
    const samples: ComponentSample[] = componentSamples.filter((sample) => sample.name === name)
    expect(samples).toHaveLength(1)
    const html = buildCatalogHtml(
        {},
        [],
        samples.map(({ name: sampleName, title, legend, render }) => ({
            name: sampleName,
            title,
            legend,
            markup: renderToString(render())
        }))
    )
    const generated = new DOMParser().parseFromString(html, "text/html")
    document.body.innerHTML = generated.querySelector("main")?.innerHTML ?? ""
    await act(async () => {
        hydrateComponentSamples(document, samples)
    })
}

describe("amostras de comportamento do catálogo", () => {
    afterEach(() => {
        document.body.innerHTML = ""
        document.body.className = ""
    })

    describe("Reveal", () => {
        it("mostra uma caixa com rolagem e três itens em sequência com os passos 0, 1 e 2", async () => {
            await hydrateSample("reveal")

            expect(document.querySelector(".catalog-reveal-box")).not.toBeNull()
            const items = document.querySelectorAll(".catalog-reveal-box .uk-reveal")

            expect(items).toHaveLength(3)
            expect(Array.from(items, (item) => item.className.match(/uk-reveal--step-(\d)/)?.[1])).toEqual(["0", "1", "2"])
        })

        it("a caixa com rolagem é uma região com nome e recebe foco pelo teclado", async () => {
            await hydrateSample("reveal")
            const box = screen.getByRole("region", { name: "Caixa de exemplo com rolagem" })

            expect(box.classList.contains("catalog-reveal-box")).toBe(true)
            expect(box.getAttribute("tabindex")).toBe("0")
        })

        it("não tem violação de acessibilidade", async () => {
            await hydrateSample("reveal")

            expect(await runAxe(screen.getByRole("region", { name: "Caixa de exemplo com rolagem" }))).toEqual([])
        })

        it("o botão Repetir remonta o exemplo", async () => {
            await hydrateSample("reveal")
            const before = document.querySelector(".catalog-reveal-box .uk-reveal")

            fireEvent.click(screen.getByRole("button", { name: "Repetir" }))

            const after = document.querySelector(".catalog-reveal-box .uk-reveal")
            expect(after).not.toBeNull()
            expect(after).not.toBe(before)
            expect(before?.isConnected).toBe(false)
        })
    })

    describe("Section", () => {
        it("mostra uma seção com título de nível 3 e dica", async () => {
            await hydrateSample("section")

            expect(screen.getByRole("heading", { level: 3, name: "Projetos em destaque" })).toBeTruthy()
            expect(screen.getByRole("region", { name: "Projetos em destaque" })).toBeTruthy()
            expect(document.querySelector(".uk-section__hint")).not.toBeNull()
        })
    })

    describe("SkeletonSwap", () => {
        it("começa carregando e troca entre os três estados pelos botões", async () => {
            await hydrateSample("skeleton-swap")

            expect(document.querySelector(".uk-skeleton")).not.toBeNull()
            expect(screen.queryByText("Dados carregados com sucesso.")).toBeNull()

            fireEvent.click(screen.getByRole("button", { name: "Dados" }))

            expect(document.querySelector(".uk-skeleton")).toBeNull()
            expect(screen.getByText("Dados carregados com sucesso.")).toBeTruthy()

            fireEvent.click(screen.getByRole("button", { name: "Erro" }))

            expect(screen.queryByText("Dados carregados com sucesso.")).toBeNull()
            expect(document.querySelector(".uk-state-card--error")).not.toBeNull()

            fireEvent.click(screen.getByRole("button", { name: "Carregando" }))

            expect(document.querySelector(".uk-skeleton")).not.toBeNull()
        })

        it("o exemplo do SkeletonSwap mostra os dados ao escolher o estado de dados", async () => {
            await hydrateSample("skeleton-swap")

            fireEvent.click(screen.getByRole("button", { name: "Dados" }))

            expect(screen.getByText("Dados carregados com sucesso.")).toBeTruthy()
        })

        it("ao escolher o erro, o cartão de erro é anunciado como alerta", async () => {
            await hydrateSample("skeleton-swap")
            expect(screen.queryByRole("alert")).toBeNull()

            fireEvent.click(screen.getByRole("button", { name: "Erro" }))

            expect(screen.getByRole("alert").classList.contains("uk-state-card--error")).toBe(true)
        })

        it("marca o estado escolhido nos botões", async () => {
            await hydrateSample("skeleton-swap")

            fireEvent.click(screen.getByRole("button", { name: "Erro" }))

            expect(screen.getByRole("button", { name: "Erro" }).getAttribute("aria-pressed")).toBe("true")
            expect(screen.getByRole("button", { name: "Dados" }).getAttribute("aria-pressed")).toBe("false")
        })
    })

    describe("AsyncSection", () => {
        it("o exemplo do AsyncSection mostra o aviso de falha ao escolher o estado de erro", async () => {
            await hydrateSample("async-section")

            fireEvent.click(screen.getByRole("button", { name: "Erro" }))

            expect(screen.getByRole("alert").textContent).toContain("Não foi possível carregar os projetos")
            expect(screen.queryByText("Projetos carregados com sucesso.")).toBeNull()
        })

        it("começa carregando e mostra os dados ao escolher o estado de dados", async () => {
            await hydrateSample("async-section")

            expect(document.querySelector(".uk-skeleton")).not.toBeNull()

            fireEvent.click(screen.getByRole("button", { name: "Dados" }))

            expect(screen.getByText("Projetos carregados com sucesso.")).toBeTruthy()
            expect(screen.getByRole("heading", { level: 3, name: "Projetos recentes" })).toBeTruthy()
        })

        it("o estado de erro com dados anteriores mostra o aviso acima dos dados", async () => {
            await hydrateSample("async-section")

            fireEvent.click(screen.getByRole("button", { name: "Erro com dados anteriores" }))

            const alert = screen.getByRole("alert")
            const data = screen.getByText("Projetos carregados com sucesso.")
            expect(Boolean(alert.compareDocumentPosition(data) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true)
        })

        it("tentar de novo volta a carregar e leva o foco ao título", async () => {
            await hydrateSample("async-section")
            fireEvent.click(screen.getByRole("button", { name: "Erro" }))

            fireEvent.click(screen.getByRole("button", { name: "Tentar de novo" }))

            expect(document.querySelector(".uk-skeleton")).not.toBeNull()
            expect(document.activeElement).toBe(screen.getByRole("heading", { level: 3, name: "Projetos recentes" }))
        })
    })

    describe("StateCard", () => {
        it("mostra os três estados lado a lado, numa grade", async () => {
            await hydrateSample("state-card")

            expect(document.querySelector(".catalog-state-grid")).not.toBeNull()
            expect(document.querySelectorAll(".catalog-state-grid .uk-state-card--empty")).toHaveLength(1)
            expect(document.querySelectorAll(".catalog-state-grid .uk-state-card--error")).toHaveLength(1)
            expect(document.querySelectorAll(".catalog-state-grid .uk-state-card--info")).toHaveLength(1)
        })

        it("o estado vazio traz uma ação que funciona pelo teclado", async () => {
            await hydrateSample("state-card")

            expect(screen.getByRole("button", { name: "Criar o primeiro" })).toBeTruthy()
        })
    })
})
