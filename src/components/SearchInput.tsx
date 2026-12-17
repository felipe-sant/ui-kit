import { useId, useRef } from "react"
import type { ChangeEvent, ReactElement } from "react"
import Icon from "./Icon.tsx"
import IconButton from "./IconButton.tsx"
import VisuallyHidden from "./VisuallyHidden.tsx"

type SearchInputProps = {
    label: string
    clearLabel: string
    value: string
    onChange: (next: string) => void
    onClear?: () => void
    placeholder?: string
    maxLength?: number
    name?: string
    id?: string
}

function SearchInput({ label, clearLabel, value, onChange, onClear, placeholder, maxLength, name, id }: SearchInputProps): ReactElement {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const inputRef = useRef<HTMLInputElement>(null)

    function handleChange(event: ChangeEvent<HTMLInputElement>): void {
        onChange(event.target.value)
    }

    function handleClear(): void {
        onChange("")
        onClear?.()
        inputRef.current?.focus()
    }

    return (
        <div className="uk-search-input">
            <label htmlFor={inputId}>
                <VisuallyHidden>{label}</VisuallyHidden>
            </label>
            <span className="uk-search-input__icon">
                <Icon name="search" />
            </span>
            <input
                ref={inputRef}
                id={inputId}
                type="search"
                className="uk-search-input__control"
                name={name}
                value={value}
                placeholder={placeholder}
                maxLength={maxLength}
                onChange={handleChange}
            />
            {value.trim() && <IconButton icon="close" label={clearLabel} className="uk-search-input__clear" onClick={handleClear} />}
        </div>
    )
}

export default SearchInput
