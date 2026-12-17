import { useEffect, useRef, type ComponentPropsWithRef, type ReactElement } from "react"
import Button from "./Button.tsx"
import IconButton from "./IconButton.tsx"
import applyMotion from "./preference/applyMotion.ts"
import type MotionValue from "./preference/MotionValue.ts"
import useSystemPreference from "./preference/useSystemPreference.ts"

type MotionToggleProps = Omit<
    ComponentPropsWithRef<"button">,
    "children" | "value" | "onChange" | "onClick" | "aria-label" | "aria-pressed" | "type"
> & {
    value: MotionValue
    onChange: (value: MotionValue) => void
    label: string
    variant?: "icon" | "labeled"
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

const nextValueOf = (pressed: boolean, systemReduced: boolean): MotionValue => {
    if (!pressed) {
        return "reduced"
    }
    return systemReduced ? "full" : "system"
}

function MotionToggle({ value, onChange, label, variant = "icon", className, ...rest }: MotionToggleProps): ReactElement {
    const systemReduced = useSystemPreference(REDUCED_MOTION_QUERY)
    const previousValue = useRef(value)
    const pressed = value === "reduced" || (value === "system" && systemReduced)

    useEffect(() => {
        if (previousValue.current === value) {
            return
        }
        previousValue.current = value
        applyMotion(document.documentElement, value)
    }, [value])

    const handleClick = (): void => {
        const next = nextValueOf(pressed, systemReduced)
        applyMotion(document.documentElement, next)
        onChange(next)
    }

    const classes = ["uk-motion-toggle", `uk-motion-toggle--${variant}`, className].filter(Boolean).join(" ")

    return variant === "icon" ? (
        <IconButton {...rest} icon="motion" label={label} aria-pressed={pressed} className={classes} onClick={handleClick} />
    ) : (
        <Button {...rest} variant="ghost" icon="motion" aria-pressed={pressed} className={classes} onClick={handleClick}>
            {label}
        </Button>
    )
}

export default MotionToggle
