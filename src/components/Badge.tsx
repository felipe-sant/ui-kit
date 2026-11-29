import type { ReactElement } from "react"

type BadgeProps = {
    label: string
    tone?: "success" | "warning" | "danger"
}

function Badge({ label, tone = "success" }: BadgeProps): ReactElement {
    const className = tone === "success" ? "uk-badge" : `uk-badge uk-badge--${tone}`

    return (
        <span className={className}>
            <span className="uk-badge__dot" aria-hidden="true" />
            {label}
        </span>
    )
}

export default Badge
