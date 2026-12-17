import type { ReactElement, ReactNode } from "react"
import Icon from "./Icon.tsx"
import type IconName from "./icon/IconName.ts"

type StateCardProps = {
    variant: "empty" | "error" | "info"
    title: string
    description?: string
    icon?: IconName
    action?: ReactNode
    announce?: boolean
}

function StateCard({ variant, title, description, icon, action, announce = true }: StateCardProps): ReactElement {
    const role = variant === "error" && announce ? "alert" : undefined

    return (
        <div className={`uk-state-card uk-state-card--${variant}`} role={role}>
            {icon && (
                <span className="uk-state-card__icon">
                    <Icon name={icon} />
                </span>
            )}
            <p className="uk-state-card__title">{title}</p>
            {description?.trim() && <p className="uk-state-card__description">{description}</p>}
            {action && <div className="uk-state-card__action">{action}</div>}
        </div>
    )
}

export default StateCard
