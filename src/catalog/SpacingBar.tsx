interface SpacingBarProps {
    name: string
    value: string
    usage: string
}

const SpacingBar = ({ name, value, usage }: SpacingBarProps) => (
    <div className="catalog-spacing-row">
        <span className="catalog-spacing-label">
            {name} · {value}
        </span>
        <div className="catalog-spacing-bar" style={{ width: `var(--${name})` }} />
        <span className="catalog-token-usage">{usage}</span>
    </div>
)

export default SpacingBar
