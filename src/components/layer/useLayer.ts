import { useEffect, useRef, useState, type RefObject } from "react"
import registerLayer from "./layerStack.ts"

function useLayer(layerRef: RefObject<HTMLElement | null>, onClose: () => void, initialFocusRef?: RefObject<HTMLElement | null>): void {
    const [opener] = useState(() => document.activeElement)
    const onCloseRef = useRef(onClose)

    useEffect(() => {
        onCloseRef.current = onClose
    })

    useEffect(() => {
        const element = layerRef.current
        if (element === null) {
            return
        }
        return registerLayer({ element, requestClose: () => onCloseRef.current() }, opener, initialFocusRef?.current ?? null)
    }, [layerRef, initialFocusRef, opener])
}

export default useLayer
