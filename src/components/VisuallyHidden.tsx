import type { AriaRole, ReactElement, ReactNode } from "react"

type VisuallyHiddenProps = {
    children: ReactNode
    as?: "span" | "div"
    role?: AriaRole
}

function VisuallyHidden({ children, as: Element = "span", role }: VisuallyHiddenProps): ReactElement {
    return (
        <Element className="uk-visually-hidden" role={role}>
            {children}
        </Element>
    )
}

export default VisuallyHidden
