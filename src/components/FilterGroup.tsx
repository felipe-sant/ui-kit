import type { ReactElement } from "react"
import Icon from "./Icon.tsx"
import type IconSize from "./icon/IconSize.ts"
import type Option from "./option/Option.ts"

const CHECK_ICON_SIZE: IconSize = 14

type FilterGroupProps<Value extends string> = {
    label: string
    options: readonly Option<Value>[]
    value: readonly Value[]
    onChange: (next: Value[]) => void
}

function FilterGroup<Value extends string>({ label, options, value, onChange }: FilterGroupProps<Value>): ReactElement | null {
    if (options.length === 0) {
        return null
    }

    const isActive = (optionValue: Value): boolean => value.includes(optionValue)

    function toggle(toggled: Value): void {
        const next = options
            .filter((option) => (option.value === toggled ? !isActive(option.value) : isActive(option.value)))
            .map((option) => option.value)
        onChange(next)
    }

    return (
        <div role="group" aria-label={label} className="uk-filter-group">
            {options.map((option) => {
                const active = isActive(option.value)
                return (
                    <button
                        key={option.value}
                        type="button"
                        className="uk-filter-group__button"
                        aria-pressed={active}
                        onClick={() => toggle(option.value)}
                    >
                        <span className="uk-filter-group__check">
                            <Icon name="check" size={CHECK_ICON_SIZE} />
                        </span>
                        {option.label}
                    </button>
                )
            })}
        </div>
    )
}

export default FilterGroup
