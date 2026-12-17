import type { FocusEvent, ReactElement } from "react"
import Icon from "./Icon.tsx"
import type IconSize from "./icon/IconSize.ts"
import type Option from "./option/Option.ts"

const CHECK_ICON_SIZE: IconSize = 14
const SCROLL_INTO_VIEW_OPTIONS: ScrollIntoViewOptions = { block: "nearest", inline: "nearest", behavior: "instant" }

type FilterGroupBaseProps<Value extends string> = {
    label: string
    options: readonly Option<Value>[]
}

type MultipleSelectionProps<Value extends string> = FilterGroupBaseProps<Value> & {
    selection?: "multiple"
    allowNone?: never
    value: readonly Value[]
    onChange: (next: Value[]) => void
}

type SingleSelectionProps<Value extends string> = FilterGroupBaseProps<Value> & {
    selection: "single"
    allowNone?: false
    value: Value | undefined
    onChange: (next: Value) => void
}

type SingleSelectionOrNoneProps<Value extends string> = FilterGroupBaseProps<Value> & {
    selection: "single"
    allowNone: true
    value?: Value
    onChange: (next: Value | undefined) => void
}

type FilterGroupProps<Value extends string> =
    | MultipleSelectionProps<Value>
    | SingleSelectionProps<Value>
    | SingleSelectionOrNoneProps<Value>

function FilterGroup<Value extends string>(props: SingleSelectionProps<Value>): ReactElement | null
function FilterGroup<Value extends string>(props: SingleSelectionOrNoneProps<Value>): ReactElement | null
function FilterGroup<Value extends string>(props: MultipleSelectionProps<Value>): ReactElement | null
function FilterGroup<Value extends string>(props: FilterGroupProps<Value>): ReactElement | null {
    const { label, options } = props

    if (options.length === 0) {
        return null
    }

    const activeValues: readonly Value[] =
        props.selection === "single" ? (props.value === undefined ? [] : [props.value]) : props.value

    const isActive = (optionValue: Value): boolean => activeValues.includes(optionValue)

    function activate(clicked: Value): void {
        if (props.selection !== "single") {
            const next = options
                .filter((option) => (option.value === clicked ? !isActive(option.value) : isActive(option.value)))
                .map((option) => option.value)
            props.onChange(next)
            return
        }
        if (!isActive(clicked)) {
            props.onChange(clicked)
            return
        }
        if (props.allowNone) {
            props.onChange(undefined)
        }
    }

    function bringIntoView(event: FocusEvent<HTMLButtonElement>): void {
        event.currentTarget.scrollIntoView?.(SCROLL_INTO_VIEW_OPTIONS)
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
                        onClick={() => activate(option.value)}
                        onFocus={bringIntoView}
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
