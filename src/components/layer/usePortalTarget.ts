import { useEffect, useState } from "react"

function usePortalTarget(): HTMLElement | null {
    const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null)

    useEffect(() => {
        setPortalTarget(document.body)
    }, [])

    return portalTarget
}

export default usePortalTarget
