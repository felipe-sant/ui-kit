import { useEffect, useRef, type ReactElement, type ReactNode } from "react"
import LoadError from "./LoadError.tsx"
import Section from "./Section.tsx"
import SkeletonSwap from "./SkeletonSwap.tsx"

type AsyncSectionProps = {
    headingId: string
    title: string
    headingLevel: 2 | 3 | 4 | 5 | 6
    hint?: string
    status: "loading" | "error" | "ready"
    skeleton: ReactNode
    loadingLabel?: string
    errorTitle: string
    errorDescription?: string
    retryLabel: string
    onRetry: () => void
    children?: ReactNode
}

function AsyncSection({
    headingId,
    title,
    headingLevel,
    hint,
    status,
    skeleton,
    loadingLabel,
    errorTitle,
    errorDescription,
    retryLabel,
    onRetry,
    children
}: AsyncSectionProps): ReactElement {
    const errorRef = useRef<HTMLDivElement>(null)
    const retryRequested = useRef(false)

    useEffect(() => {
        if (!retryRequested.current) {
            return
        }
        if (status === "loading") {
            document.getElementById(headingId)?.focus()
            return
        }
        if (status === "error") {
            errorRef.current?.focus()
        } else {
            document.getElementById(headingId)?.focus()
        }
        retryRequested.current = false
    }, [status, headingId])

    function retry() {
        retryRequested.current = true
        onRetry()
    }

    return (
        <Section headingId={headingId} title={title} headingLevel={headingLevel} hint={hint}>
            {status === "error" && (
                <LoadError ref={errorRef} className="uk-async-section__error" title={errorTitle} description={errorDescription} retryLabel={retryLabel} onRetry={retry} />
            )}
            <SkeletonSwap status={status === "loading" ? "loading" : "ready"} skeleton={skeleton} error={null} loadingLabel={loadingLabel}>
                {children}
            </SkeletonSwap>
        </Section>
    )
}

export default AsyncSection
