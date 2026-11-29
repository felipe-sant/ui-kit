interface ColorSwatchProps {
    name: string
    usage: string
    light: string
    dark: string
}

const ColorSwatch = ({ name, usage, light, dark }: ColorSwatchProps) => (
    <article className="catalog-swatch">
        <div className="catalog-swatch-color" style={{ backgroundColor: `var(--${name})` }} />
        <div className="catalog-swatch-body">
            <span className="catalog-token-name">--{name}</span>
            <span className="catalog-token-values">
                claro {light} · escuro {dark}
            </span>
            <p className="catalog-token-usage">{usage}</p>
        </div>
    </article>
)

export default ColorSwatch
