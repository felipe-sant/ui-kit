import type { ReactElement } from "react"

type SkeletonProps = {
    shape?: "line" | "title" | "media" | "photo" | "card" | "fill"
    width?: "full" | "medium" | "short"
    announceLabel?: string
}

function Skeleton({ shape = "line", width = "full", announceLabel }: SkeletonProps): ReactElement {
    return (
        <>
            <span className={`uk-skeleton uk-skeleton--${shape} uk-skeleton--${width}`} aria-hidden="true" />
            {announceLabel?.trim() && (
                <span className="uk-visually-hidden" role="status">
                    {announceLabel}
                </span>
            )}
        </>
    )
}

export default Skeleton
