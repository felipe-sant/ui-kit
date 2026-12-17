import type { ReactElement, ReactNode } from "react"

type SkeletonSwapProps = {
    status: "loading" | "error" | "ready"
    skeleton: ReactNode
    error: ReactNode
    children: ReactNode
    loadingLabel?: string
}

function SkeletonSwap({ status, skeleton, error, children, loadingLabel }: SkeletonSwapProps): ReactElement {
    return (
        <div key={status} className={`uk-skeleton-swap uk-skeleton-swap--${status}`}>
            {status === "loading" && (
                <>
                    {skeleton}
                    {loadingLabel?.trim() && (
                        <span className="uk-visually-hidden" role="status">
                            {loadingLabel}
                        </span>
                    )}
                </>
            )}
            {status === "error" && error}
            {status === "ready" && children}
        </div>
    )
}

export default SkeletonSwap
