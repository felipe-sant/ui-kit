import type { ReactElement, ReactNode } from "react"

type SkipLinkProps = {
    targetId: string
    children: ReactNode
    inert?: boolean
}

function SkipLink({ targetId, children, inert }: SkipLinkProps): ReactElement {
    return (
        <a href={`#${targetId}`} className="uk-skip-link" inert={inert}>
            {children}
        </a>
    )
}

export default SkipLink
