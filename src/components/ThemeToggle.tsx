import { useEffect, useRef, type ComponentPropsWithRef, type KeyboardEvent, type ReactElement } from "react"
import Button from "./Button.tsx"
import IconButton from "./IconButton.tsx"
import type IconName from "./icon/IconName.ts"
import applyTheme from "./preference/applyTheme.ts"
import type ThemeValue from "./preference/ThemeValue.ts"

type ThemeToggleProps = Omit<ComponentPropsWithRef<"div">, "children" | "role" | "onChange" | "aria-label"> & {
    value: ThemeValue
    onChange: (value: ThemeValue) => void
    label: string
    lightLabel: string
    darkLabel: string
    systemLabel: string
    variant?: "icon" | "labeled"
}

type ThemeOption = {
    value: ThemeValue
    icon: IconName
    label: string
}

const NEXT_KEYS = ["ArrowRight", "ArrowDown"]
const PREVIOUS_KEYS = ["ArrowLeft", "ArrowUp"]

const targetIndexOf = (key: string, currentIndex: number, optionCount: number): number | undefined => {
    if (NEXT_KEYS.includes(key)) {
        return (currentIndex + 1) % optionCount
    }
    if (PREVIOUS_KEYS.includes(key)) {
        return (currentIndex - 1 + optionCount) % optionCount
    }
    if (key === "Home") {
        return 0
    }
    if (key === "End") {
        return optionCount - 1
    }
    return undefined
}

function ThemeToggle({
    value,
    onChange,
    label,
    lightLabel,
    darkLabel,
    systemLabel,
    variant = "icon",
    className,
    ...rest
}: ThemeToggleProps): ReactElement {
    const optionRefs = useRef<(HTMLButtonElement | null)[]>([])
    const previousValue = useRef(value)

    useEffect(() => {
        if (previousValue.current === value) {
            return
        }
        previousValue.current = value
        applyTheme(document.documentElement, value)
    }, [value])

    const options: ThemeOption[] = [
        { value: "light", icon: "sun", label: lightLabel },
        { value: "dark", icon: "moon", label: darkLabel },
        { value: "system", icon: "settings", label: systemLabel }
    ]

    const choose = (chosen: ThemeValue): void => {
        if (chosen === value) {
            return
        }
        applyTheme(document.documentElement, chosen)
        onChange(chosen)
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
        const targetIndex = targetIndexOf(event.key, index, options.length)
        const target = targetIndex === undefined ? undefined : options[targetIndex]
        if (targetIndex === undefined || !target) {
            return
        }
        event.preventDefault()
        optionRefs.current[targetIndex]?.focus()
        choose(target.value)
    }

    const classes = ["uk-theme-toggle", `uk-theme-toggle--${variant}`, className].filter(Boolean).join(" ")

    return (
        <div {...rest} role="radiogroup" aria-label={label} className={classes}>
            {options.map((option, index) => {
                const selected = option.value === value
                const optionProps = {
                    role: "radio",
                    "aria-checked": selected,
                    tabIndex: selected ? 0 : -1,
                    className: "uk-theme-toggle__option",
                    ref: (element: HTMLButtonElement | null) => {
                        optionRefs.current[index] = element
                    },
                    onClick: () => choose(option.value),
                    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => handleKeyDown(event, index)
                }
                return variant === "icon" ? (
                    <IconButton key={option.value} {...optionProps} icon={option.icon} label={option.label} />
                ) : (
                    <Button key={option.value} {...optionProps} variant="ghost" icon={option.icon}>
                        {option.label}
                    </Button>
                )
            })}
        </div>
    )
}

export default ThemeToggle
