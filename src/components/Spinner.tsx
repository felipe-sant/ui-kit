import type { ReactElement } from "react"
import Icon from "./Icon.tsx"
import type IconSize from "./icon/IconSize.ts"

type SpinnerProps = {
    size?: IconSize
    label?: string
}

const DEFAULT_SPINNER_SIZE: IconSize = 14

function Spinner({ size = DEFAULT_SPINNER_SIZE, label }: SpinnerProps): ReactElement {
    const isLabelled = label !== undefined && label.trim() !== ""

    return (
        <span
            className="uk-spinner"
            role={isLabelled ? "status" : undefined}
            aria-hidden={isLabelled ? undefined : "true"}
        >
            <span className="uk-spinner__arc" aria-hidden="true">
                <Icon name="spinner" size={size} />
            </span>
            {isLabelled && <span className="uk-visually-hidden">{label}</span>}
        </span>
    )
}

export default Spinner
