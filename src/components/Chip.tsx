import type { ReactElement, ReactNode } from "react"

type ChipProps = {
    children: ReactNode
    font?: "mono" | "body"
}

function Chip({ children, font = "mono" }: ChipProps): ReactElement {
    const className = font === "body" ? "uk-chip uk-chip--body" : "uk-chip"

    return <span className={className}>{children}</span>
}

export default Chip
