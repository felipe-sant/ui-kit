import type { ReactElement, ReactNode } from "react"

type HeadingLevel = 2 | 3 | 4 | 5 | 6

const headingTags: Record<HeadingLevel, "h2" | "h3" | "h4" | "h5" | "h6"> = {
    2: "h2",
    3: "h3",
    4: "h4",
    5: "h5",
    6: "h6"
}

type SectionProps = {
    headingId: string
    title: string
    headingLevel: HeadingLevel
    hint?: string
    children: ReactNode
}

function Section({ headingId, title, headingLevel, hint, children }: SectionProps): ReactElement {
    const Heading = headingTags[headingLevel]

    return (
        <section className="uk-section" aria-labelledby={headingId}>
            <Heading id={headingId} className="uk-section__title" tabIndex={-1}>
                {title}
            </Heading>
            {hint?.trim() && <p className="uk-section__hint">{hint}</p>}
            {children}
        </section>
    )
}

export default Section
