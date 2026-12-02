import type { ReactElement } from "react"
import iconDrawings from "./icon/iconDrawings.tsx"
import type IconName from "./icon/IconName.ts"
import type IconSize from "./icon/IconSize.ts"

type IconProps = {
    name: IconName
    size?: IconSize
}

const DEFAULT_ICON_SIZE: IconSize = 16
const STROKE_WIDTH = 2

function Icon({ name, size = DEFAULT_ICON_SIZE }: IconProps): ReactElement {
    return (
        <svg
            className="uk-icon"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={name === "star" ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
        >
            {iconDrawings[name]}
        </svg>
    )
}

export default Icon
