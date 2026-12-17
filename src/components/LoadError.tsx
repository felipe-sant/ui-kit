import type { ReactElement, Ref } from "react"
import Button from "./Button.tsx"
import Icon from "./Icon.tsx"
import type IconSize from "./icon/IconSize.ts"

const ALERT_ICON_SIZE: IconSize = 24

type LoadErrorProps = {
    title: string
    description?: string
    retryLabel: string
    onRetry: () => void
    id?: string
    announce?: boolean
    ref?: Ref<HTMLDivElement>
    className?: string
}

function LoadError({
    title,
    description,
    retryLabel,
    onRetry,
    id,
    announce = true,
    ref,
    className
}: LoadErrorProps): ReactElement {
    const classes = ["uk-load-error", className].filter(Boolean).join(" ")

    return (
        <div ref={ref} id={id} className={classes} role={announce ? "alert" : undefined} tabIndex={-1}>
            <span className="uk-load-error__icon">
                <Icon name="alert" size={ALERT_ICON_SIZE} />
            </span>
            <div className="uk-load-error__text">
                <p className="uk-load-error__title">{title}</p>
                {description?.trim() && <p className="uk-load-error__description">{description}</p>}
                <Button variant="secondary" size="md" className="uk-load-error__retry" onClick={() => onRetry()}>
                    {retryLabel}
                </Button>
            </div>
        </div>
    )
}

export default LoadError
