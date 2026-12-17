import { afterEach, beforeEach, describe, expect, it } from "vitest"
import { act, renderHook } from "@testing-library/react"
import useSystemPreference from "../preference/useSystemPreference.ts"
import installMatchMedia, { type MatchMediaMock } from "../../testing/mockMatchMedia.ts"

const QUERY = "(prefers-color-scheme: dark)"

describe("useSystemPreference", () => {
    let matchMedia: MatchMediaMock

    beforeEach(() => {
        matchMedia = installMatchMedia({ [QUERY]: true })
    })

    afterEach(() => {
        matchMedia.restore()
    })

    it("devolve o valor real da consulta no navegador", () => {
        const { result } = renderHook(() => useSystemPreference(QUERY))
        expect(result.current).toBe(true)
    })

    it("acompanha o aviso de mudança da consulta", () => {
        const { result } = renderHook(() => useSystemPreference(QUERY))
        act(() => matchMedia.setMatches(QUERY, false))
        expect(result.current).toBe(false)
        act(() => matchMedia.setMatches(QUERY, true))
        expect(result.current).toBe(true)
    })

    it("deixa de escutar ao sair da tela", () => {
        const { unmount } = renderHook(() => useSystemPreference(QUERY))
        expect(matchMedia.listenerCount(QUERY)).toBe(1)
        unmount()
        expect(matchMedia.listenerCount(QUERY)).toBe(0)
    })

    it("devolve falso sem erro quando o navegador não tem a consulta", () => {
        matchMedia.restore()
        Object.defineProperty(window, "matchMedia", { value: undefined, configurable: true, writable: true })
        const { result } = renderHook(() => useSystemPreference(QUERY))
        expect(result.current).toBe(false)
    })

    it("não se inscreve de novo a cada desenho com a mesma consulta", () => {
        const { rerender } = renderHook(() => useSystemPreference(QUERY))

        rerender()
        rerender()

        expect(matchMedia.subscriptionCount(QUERY)).toBe(1)
    })
})
