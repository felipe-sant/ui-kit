import { useEffect, useRef } from "react"
import type { RefObject } from "react"

function useFocusOnError(
    fieldRef: RefObject<HTMLElement | null>,
    error: string | undefined,
    enabled: boolean
): void {
    const previousError = useRef(error)

    useEffect(() => {
        if (enabled && !previousError.current && error) {
            fieldRef.current?.focus()
        }
        previousError.current = error
    }, [fieldRef, error, enabled])
}

export default useFocusOnError
