import { useCallback, useId, useRef } from "react"
import type {
    ChangeEventHandler,
    ComponentPropsWithoutRef,
    FocusEventHandler,
    ReactElement,
    ReactNode,
    Ref
} from "react"
import Icon from "./Icon.tsx"
import useFocusOnError from "./textField/useFocusOnError.ts"

type FieldElement = HTMLInputElement | HTMLTextAreaElement

type TextFieldProps = {
    label: string
    hint?: string
    error?: string
    multiline?: boolean
    rows?: number
    required?: boolean
    describedBy?: string
    reserveMessageSpace?: boolean
    focusOnError?: boolean
    announceError?: boolean
    labelAddon?: ReactNode
    inputRef?: Ref<FieldElement>
    type?: ComponentPropsWithoutRef<"input">["type"]
    name?: string
    value?: string
    defaultValue?: string
    placeholder?: string
    maxLength?: number
    autoComplete?: string
    inputMode?: ComponentPropsWithoutRef<"input">["inputMode"]
    disabled?: boolean
    onChange?: ChangeEventHandler<FieldElement>
    onBlur?: FocusEventHandler<FieldElement>
}

const DEFAULT_ROWS = 4
const MIN_ROWS = 1
const ERROR_ICON_SIZE = 14

const normalizeRows = (rows: number): number =>
    Number.isFinite(rows) ? Math.max(MIN_ROWS, Math.trunc(rows)) : DEFAULT_ROWS

const presentText = (text: string | undefined): string | undefined => (text?.trim() ? text : undefined)

function TextField({
    label,
    hint: rawHint,
    error: rawError,
    multiline = false,
    rows = DEFAULT_ROWS,
    required = false,
    describedBy,
    reserveMessageSpace = false,
    focusOnError = false,
    announceError = true,
    labelAddon,
    inputRef,
    type = "text",
    ...fieldProps
}: TextFieldProps): ReactElement {
    const id = useId()
    const hint = presentText(rawHint)
    const error = presentText(rawError)
    const fieldRef = useRef<FieldElement | null>(null)
    useFocusOnError(fieldRef, error, focusOnError)
    const setFieldRef = useCallback(
        (element: FieldElement | null) => {
            fieldRef.current = element
            if (typeof inputRef === "function") {
                const cleanup = inputRef(element)
                return typeof cleanup === "function"
                    ? () => {
                          fieldRef.current = null
                          cleanup()
                      }
                    : undefined
            }
            if (inputRef) {
                inputRef.current = element
            }
            return undefined
        },
        [inputRef]
    )
    const messageId = `${id}-message`
    const message = error || hint
    const describedByIds = [message ? messageId : undefined, describedBy].filter(Boolean).join(" ")
    const sharedProps = {
        ...fieldProps,
        id,
        ref: setFieldRef,
        className: error ? "uk-text-field__control uk-text-field__control--invalid" : "uk-text-field__control",
        "aria-invalid": error ? true : undefined,
        "aria-required": required || undefined,
        "aria-describedby": describedByIds || undefined
    }

    const labelElement = (
        <label
            htmlFor={id}
            className={required ? "uk-text-field__label uk-text-field__label--required" : "uk-text-field__label"}
        >
            {label}
        </label>
    )

    return (
        <div className="uk-text-field">
            {labelAddon ? (
                <div className="uk-text-field__label-row">
                    {labelElement}
                    {labelAddon}
                </div>
            ) : (
                labelElement
            )}
            {multiline ? <textarea {...sharedProps} rows={normalizeRows(rows)} /> : <input {...sharedProps} type={type} />}
            {(message || reserveMessageSpace) && (
                <div className="uk-text-field__message">
                    {message && (
                        <p
                            id={messageId}
                            className={error ? "uk-text-field__error" : "uk-text-field__hint"}
                            role={error && announceError ? "alert" : undefined}
                        >
                            {error && <Icon name="alert" size={ERROR_ICON_SIZE} />}
                            {message}
                        </p>
                    )}
                </div>
            )}
        </div>
    )
}

export default TextField
