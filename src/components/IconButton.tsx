import type { ComponentPropsWithRef, ReactElement } from "react"
import Icon from "./Icon.tsx"
import type IconName from "./icon/IconName.ts"

type IconButtonProps = Omit<ComponentPropsWithRef<"button">, "aria-label" | "children"> & {
    icon: IconName
    label: string
}

const ICON_BUTTON_ICON_SIZE = 20

function IconButton({ icon, label, type = "button", className, ...rest }: IconButtonProps): ReactElement {
    const classes = ["uk-icon-button", className].filter(Boolean).join(" ")

    return (
        <button {...rest} type={type} className={classes} aria-label={label}>
            <Icon name={icon} size={ICON_BUTTON_ICON_SIZE} />
        </button>
    )
}

export default IconButton
