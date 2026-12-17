import { useSyncExternalStore } from "react"

const SERVER_SNAPSHOT = false

const subscribeTo =
    (query: string) =>
    (onChange: () => void): (() => void) => {
        if (typeof window.matchMedia !== "function") {
            return () => {}
        }
        const mediaQueryList = window.matchMedia(query)
        mediaQueryList.addEventListener("change", onChange)
        return () => mediaQueryList.removeEventListener("change", onChange)
    }

const readSnapshot = (query: string): boolean =>
    typeof window.matchMedia === "function" ? window.matchMedia(query).matches : SERVER_SNAPSHOT

const useSystemPreference = (query: string): boolean =>
    useSyncExternalStore(
        subscribeTo(query),
        () => readSnapshot(query),
        () => SERVER_SNAPSHOT
    )

export default useSystemPreference
