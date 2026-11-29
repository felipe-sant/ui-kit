import type { ComponentPropsWithRef, MouseEvent, ReactElement, ReactNode } from "react"
import Icon from "./Icon.tsx"
import Spinner from "./Spinner.tsx"
import type IconName from "./icon/IconName.ts"

type ButtonProps = Omit<ComponentPropsWithRef<"button">, "children"> & {
    children: ReactNode
    variant?: "primary" | "secondary" | "ghost"
    size?: "sm" | "md" | "lg"
    loading?: boolean
    fullWidth?: boolean
    icon?: IconName
    iconPosition?: "start" | "end"
}

function Button({
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    icon,
    iconPosition = "start",
    type = "button",
    className,
    onClick,
    children,
    "aria-disabled": ariaDisabled,
    ...rest
}: ButtonProps): ReactElement {
    const classes = ["uk-button", `uk-button--${variant}`, `uk-button--${size}`, fullWidth && "uk-button--full-width", className]
        .filter(Boolean)
        .join(" ")

    function handleClick(event: MouseEvent<HTMLButtonElement>): void {
        if (loading) {
            event.preventDefault()
            return
        }
        onClick?.(event)
    }

    const visual = loading ? <Spinner /> : icon && <Icon name={icon} />

    return (
        <button
            {...rest}
            type={type}
            className={classes}
            aria-busy={loading || undefined}
            aria-disabled={loading || ariaDisabled || undefined}
            onClick={handleClick}
        >
            {iconPosition === "start" && visual}
            {children}
            {iconPosition === "end" && visual}
        </button>
    )
}

export default Button
