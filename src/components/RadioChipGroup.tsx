import { useId, useRef } from "react"
import type { KeyboardEvent, ReactElement } from "react"
import Icon from "./Icon.tsx"
import type IconSize from "./icon/IconSize.ts"
import type Option from "./option/Option.ts"

const CHECK_ICON_SIZE: IconSize = 14
const SPACE_KEY = " "

type RadioChipGroupBaseProps<Value extends string> = {
    legend: string
    options: readonly Option<Value>[]
    name?: string
    disabled?: boolean
    className?: string
}

type RadioChipGroupProps<Value extends string> = RadioChipGroupBaseProps<Value> &
    (
        | { allowNone?: false; value: Value; onChange: (next: Value) => void }
        | { allowNone: true; value?: Value; onChange: (next: Value | undefined) => void }
    )

function RadioChipGroup<Value extends string>(props: RadioChipGroupProps<Value>): ReactElement {
    const { legend, options, name, disabled = false, className, value } = props
    const generatedName = useId()
    const classes = ["uk-radio-chip-group", className].filter(Boolean).join(" ")
    const spaceHandledRef = useRef(false)

    function select(next: Value): void {
        if (spaceHandledRef.current) {
            return
        }
        props.onChange(next)
    }

    function clearIfSelected(optionValue: Value): void {
        if (spaceHandledRef.current) {
            return
        }
        if (props.allowNone && optionValue === value) {
            props.onChange(undefined)
        }
    }

    function clearSelectedOnSpace(event: KeyboardEvent<HTMLInputElement>, optionValue: Value): void {
        if (event.key !== SPACE_KEY || !props.allowNone || optionValue !== value) {
            return
        }
        event.preventDefault()
        spaceHandledRef.current = true
        setTimeout(() => {
            spaceHandledRef.current = false
        }, 0)
        props.onChange(undefined)
    }

    return (
        <fieldset className={classes} disabled={disabled}>
            <legend className="uk-radio-chip-group__legend">{legend}</legend>
            <div className="uk-radio-chip-group__options">
                {options.map((option) => {
                    const checked = option.value === value
                    return (
                        <label key={option.value} className="uk-radio-chip-group__chip">
                            <input
                                type="radio"
                                className="uk-radio-chip-group__input"
                                name={name ?? generatedName}
                                value={option.value}
                                checked={checked}
                                disabled={disabled}
                                onChange={() => select(option.value)}
                                onClick={() => clearIfSelected(option.value)}
                                onKeyUp={(event) => clearSelectedOnSpace(event, option.value)}
                            />
                            <span className="uk-radio-chip-group__check">
                                <Icon name="check" size={CHECK_ICON_SIZE} />
                            </span>
                            <span className="uk-radio-chip-group__text">{option.label}</span>
                        </label>
                    )
                })}
            </div>
        </fieldset>
    )
}

export default RadioChipGroup
