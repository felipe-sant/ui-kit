interface TextSpecimenProps {
    name: string
    family: string
    fontSize: string
    lineHeight: string
    fontWeight: number
    letterSpacing?: string
    usage: string
}

const SAMPLE_TEXT = "Desenvolvedor full stack em TypeScript"

const TextSpecimen = ({ name, family, fontSize, lineHeight, fontWeight, letterSpacing, usage }: TextSpecimenProps) => (
    <div className="catalog-specimen">
        <p className="catalog-specimen-meta">
            {name} · {family} · {fontSize} · linha {lineHeight} · peso {fontWeight}
            {letterSpacing ? ` · letras ${letterSpacing}` : ""} · {usage}
        </p>
        <p
            className="catalog-specimen-sample"
            style={{
                fontFamily: `var(--font-${family})`,
                fontSize: `var(--font-size-${name})`,
                lineHeight: `var(--line-height-${name})`,
                fontWeight: `var(--font-weight-${name})`,
                letterSpacing: letterSpacing ? `var(--letter-spacing-${name})` : undefined
            }}
        >
            {SAMPLE_TEXT}
        </p>
    </div>
)

export default TextSpecimen
