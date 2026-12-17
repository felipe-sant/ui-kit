import type { ReactElement } from "react"
import Skeleton from "./Skeleton.tsx"
import VisuallyHidden from "./VisuallyHidden.tsx"

const DEFAULT_CHIP_COUNT = 3
const MAX_CHIP_COUNT = 12

type ChipsSkeletonProps = {
    count?: number
    className?: string
    announceLabel?: string
}

const normalizeCount = (count: number): number =>
    Number.isNaN(count) ? DEFAULT_CHIP_COUNT : Math.min(MAX_CHIP_COUNT, Math.max(0, Math.floor(count)))

function ChipsSkeleton({ count = DEFAULT_CHIP_COUNT, className, announceLabel }: ChipsSkeletonProps): ReactElement {
    const classes = ["uk-chips-skeleton", className].filter(Boolean).join(" ")
    const chipKeys = Array.from({ length: normalizeCount(count) }, (_, index) => index)

    return (
        <div className={classes}>
            {chipKeys.map((key) => (
                <Skeleton key={key} />
            ))}
            {announceLabel?.trim() && <VisuallyHidden role="status">{announceLabel}</VisuallyHidden>}
        </div>
    )
}

export default ChipsSkeleton
