import type { ComponentProps } from "react"
import { afterEach, beforeEach, describe, it, expect, expectTypeOf, vi } from "vitest"
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import Reveal from "../Reveal.tsx"
import runAxe from "../../testing/runAxe.ts"

type ObserverCallback = (entries: { isIntersecting: boolean }[]) => void

const observers: FakeObserver[] = []

class FakeObserver {
    callback: ObserverCallback
    observe = vi.fn()
    disconnect = vi.fn()
    unobserve = vi.fn()

    constructor(callback: ObserverCallback) {
        this.callback = callback
        observers.push(this)
    }

    enter() {
        act(() => this.callback([{ isIntersecting: true }]))
    }

    leave() {
        act(() => this.callback([{ isIntersecting: false }]))
    }
}

type MediaListener = () => void

const mediaState = { matches: false, listeners: new Set<MediaListener>(), removed: 0 }

const fakeMatchMedia = () => ({
    get matches() {
        return mediaState.matches
    },
    addEventListener: (_type: string, listener: MediaListener) => mediaState.listeners.add(listener),
    removeEventListener: (_type: string, listener: MediaListener) => {
        mediaState.removed += 1
        mediaState.listeners.delete(listener)
    }
})

const setSystemReducedMotion = (matches: boolean) => {
    mediaState.matches = matches
    act(() => mediaState.listeners.forEach((listener) => listener()))
}

const placeBelowFold = () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, window.innerHeight * 2, 100, 100))
}

const placeInsideView = () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 10, 100, 100))
}

const installBrowserDoubles = () => {
    vi.stubGlobal("IntersectionObserver", FakeObserver)
    vi.stubGlobal("matchMedia", fakeMatchMedia)
}

const hiddenClass = "uk-reveal--hidden"

const wrapper = (container: HTMLElement) => container.querySelector(".uk-reveal")

describe("Reveal", () => {
    beforeEach(() => {
        observers.length = 0
        mediaState.matches = false
        mediaState.listeners.clear()
        mediaState.removed = 0
        document.documentElement.removeAttribute("data-motion")
        installBrowserDoubles()
    })

    afterEach(() => {
        vi.restoreAllMocks()
        vi.unstubAllGlobals()
        document.documentElement.removeAttribute("data-motion")
    })

    it("abaixo da área visível, com movimento normal, o conteúdo fica escondido até entrar na tela", () => {
        placeBelowFold()
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(true)

        observers[0]?.enter()

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
        expect(screen.getByText("Conteúdo")).toBeTruthy()
    })

    it("já na área visível ao carregar, nunca fica escondido nem observa a rolagem", () => {
        placeInsideView()
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
        expect(observers).toHaveLength(0)
    })

    it("depois da primeira entrada, para de observar e não esconde de novo ao sair e voltar", () => {
        placeBelowFold()
        const { container } = render(<Reveal>Conteúdo</Reveal>)
        const observer = observers[0]

        observer?.enter()

        expect(observer?.disconnect).toHaveBeenCalled()

        observer?.leave()
        observer?.enter()

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
    })

    it("dentro de uma caixa com rolagem, o que está abaixo da parte visível da caixa fica escondido mesmo estando dentro da janela", () => {
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            return this.classList.contains("uk-reveal") ? new DOMRect(0, 300, 100, 100) : new DOMRect(0, 100, 100, 100)
        })
        const { container } = render(
            <div style={{ overflowY: "auto" }}>
                <Reveal>Conteúdo</Reveal>
            </div>
        )

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(true)

        observers[0]?.enter()

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
    })

    it("dentro de uma caixa com rolagem, o que já está na parte visível da caixa nunca fica escondido", () => {
        vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
            return this.classList.contains("uk-reveal") ? new DOMRect(0, 120, 100, 50) : new DOMRect(0, 100, 100, 400)
        })
        const { container } = render(
            <div style={{ overflowY: "auto" }}>
                <Reveal>Conteúdo</Reveal>
            </div>
        )

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
    })

    it("sem passo, usa o passo 0", () => {
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains("uk-reveal--step-0")).toBe(true)
    })

    it.each([
        [0, 0],
        [3, 3],
        [5, 5],
        [-1, 0],
        [-40, 0],
        [6, 5],
        [99, 5],
        [Number.NaN, 0]
    ])("com o passo %s, aplica o passo %s", (step, expected) => {
        const { container } = render(<Reveal step={step}>Conteúdo</Reveal>)
        const classes = Array.from(wrapper(container)?.classList ?? []).filter((name) => name.startsWith("uk-reveal--step-"))

        expect(classes).toEqual([`uk-reveal--step-${expected}`])
    })

    it("com data-motion reduced na raiz, nunca fica escondido", () => {
        placeBelowFold()
        document.documentElement.setAttribute("data-motion", "reduced")
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
        expect(observers).toHaveLength(0)
    })

    it("com a preferência do sistema por menos movimento e a raiz sem data-motion, nunca fica escondido", () => {
        placeBelowFold()
        mediaState.matches = true
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
    })

    it("com a preferência do sistema por menos movimento e a página escolhendo outro modo, fica escondido", () => {
        placeBelowFold()
        mediaState.matches = true
        document.documentElement.setAttribute("data-motion", "full")
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(true)
    })

    it("se o sistema passa a pedir menos movimento com o conteúdo escondido, ele aparece", () => {
        placeBelowFold()
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(true)

        setSystemReducedMotion(true)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
    })

    it("se a página passa a pedir menos movimento com o conteúdo escondido, ele aparece", async () => {
        placeBelowFold()
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(true)

        document.documentElement.setAttribute("data-motion", "reduced")

        await waitFor(() => expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false))
    })

    it("sem observação de rolagem no navegador, o conteúdo aparece direto e sem erro", () => {
        vi.stubGlobal("IntersectionObserver", undefined)
        placeBelowFold()
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
        expect(screen.getByText("Conteúdo")).toBeTruthy()
    })

    it("sem a consulta de preferência do sistema, ainda esconde e revela normalmente", () => {
        vi.stubGlobal("matchMedia", undefined)
        placeBelowFold()
        const { container } = render(<Reveal>Conteúdo</Reveal>)

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(true)

        observers[0]?.enter()

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
    })

    it("chegar com Tab num elemento dentro do conteúdo escondido revela o conteúdo", () => {
        placeBelowFold()
        const { container } = render(
            <Reveal>
                <button type="button">Ação</button>
            </Reveal>
        )

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(true)

        fireEvent.focusIn(screen.getByRole("button", { name: "Ação" }))

        expect(wrapper(container)?.classList.contains(hiddenClass)).toBe(false)
        expect(observers[0]?.disconnect).toHaveBeenCalled()
    })

    it("desmontar antes da entrada desliga a observação e os ouvintes, sem erro", () => {
        placeBelowFold()
        const { unmount } = render(<Reveal>Conteúdo</Reveal>)
        const observer = observers[0]

        expect(mediaState.listeners.size).toBe(1)

        expect(() => unmount()).not.toThrow()

        expect(observer?.disconnect).toHaveBeenCalled()
        expect(mediaState.listeners.size).toBe(0)
    })

    it("desmontar antes da entrada desliga a observação do atributo da página e o ouvinte de foco", () => {
        placeBelowFold()
        const disconnectAttributeObserver = vi.spyOn(MutationObserver.prototype, "disconnect")
        const removeListener = vi.spyOn(HTMLElement.prototype, "removeEventListener")
        const { unmount } = render(<Reveal>Conteúdo</Reveal>)

        unmount()

        expect(disconnectAttributeObserver).toHaveBeenCalled()
        expect(removeListener.mock.calls.map(([type]) => type)).toContain("focusin")
    })

    it("depois da primeira entrada, desliga a observação do atributo da página e o ouvinte de foco", () => {
        placeBelowFold()
        const disconnectAttributeObserver = vi.spyOn(MutationObserver.prototype, "disconnect")
        const removeListener = vi.spyOn(HTMLElement.prototype, "removeEventListener")
        render(<Reveal>Conteúdo</Reveal>)

        observers[0]?.enter()

        expect(disconnectAttributeObserver).toHaveBeenCalled()
        expect(removeListener.mock.calls.map(([type]) => type)).toContain("focusin")
        expect(mediaState.listeners.size).toBe(0)
    })

    it("não acrescenta atributos de acessibilidade nem muda o que é lido do conteúdo", async () => {
        placeBelowFold()
        const { container } = render(
            <Reveal>
                <p>Texto lido</p>
            </Reveal>
        )
        const before = container.querySelector(".uk-reveal")?.getAttributeNames().filter((name) => name.startsWith("aria-") || name === "role")

        observers[0]?.enter()

        const after = container.querySelector(".uk-reveal")?.getAttributeNames().filter((name) => name.startsWith("aria-") || name === "role")

        expect(before).toEqual([])
        expect(after).toEqual([])
        expect(screen.getByText("Texto lido")).toBeTruthy()
    })

    it("não traz nenhum texto além do conteúdo recebido", () => {
        placeBelowFold()
        const { container } = render(<Reveal>Só isto</Reveal>)

        expect(container.textContent).toBe("Só isto")
    })

    it("exige o conteúdo e aceita o passo de 0 a 5", () => {
        type Props = ComponentProps<typeof Reveal>

        expectTypeOf<{}>().not.toExtend<Props>()
        expectTypeOf<{ children: "a" }>().toExtend<Props>()
        expectTypeOf<{ children: "a"; step: 3 }>().toExtend<Props>()
    })

    it("não tem violação de acessibilidade antes e depois da entrada", async () => {
        placeBelowFold()
        const { container } = render(
            <Reveal step={2}>
                <h2>Título</h2>
                <button type="button">Ação</button>
            </Reveal>
        )

        expect(await runAxe(container)).toEqual([])

        observers[0]?.enter()

        expect(await runAxe(container)).toEqual([])
    })
})
