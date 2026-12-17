import { useCallback, useSyncExternalStore } from "react"

const SERVER_SNAPSHOT = false

const useSystemPreference = (query: string): boolean => {
    const subscribe = useCallback(
        (onChange: () => void): (() => void) => {
            if (typeof window.matchMedia !== "function") {
                return () => {}
            }
            const mediaQueryList = window.matchMedia(query)
            mediaQueryList.addEventListener("change", onChange)
            return () => mediaQueryList.removeEventListener("change", onChange)
        },
        [query]
    )
    const getSnapshot = useCallback(
        (): boolean => (typeof window.matchMedia === "function" ? window.matchMedia(query).matches : SERVER_SNAPSHOT),
        [query]
    )

    return useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT)
}

export default useSystemPreference
