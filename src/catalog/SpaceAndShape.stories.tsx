import type { Meta, StoryObj } from "@storybook/react-vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import SpacingBar from "./SpacingBar.tsx"

const SpaceAndShape = () => (
    <main className="catalog-page">
        <h1 className="catalog-title">Espaço e forma</h1>
        <p className="catalog-intro">Escala de espaço, raio único e a única sombra do sistema.</p>

        <h2 className="catalog-section-title">Espaço</h2>
        {tokens.spacing.tokens.map((token) => (
            <SpacingBar key={token.name} name={token.name} value={token.value} usage={token.usage} />
        ))}

        <h2 className="catalog-section-title">Raio</h2>
        <div className="catalog-grid">
            {tokens.radius.tokens.map((token) => (
                <div key={token.name}>
                    <div className="catalog-shape-box" style={{ borderRadius: `var(--${token.name})` }} />
                    <p className="catalog-specimen-meta">
                        --{token.name} · {token.value}
                    </p>
                    <p className="catalog-token-usage">{token.usage}</p>
                </div>
            ))}
        </div>

        <h2 className="catalog-section-title">Sombra</h2>
        <div className="catalog-grid">
            {tokens.shadow.tokens.map((token) => (
                <div key={token.name}>
                    <div
                        className="catalog-shape-box"
                        style={{ borderRadius: "var(--radius)", boxShadow: `var(--${token.name})` }}
                    />
                    <p className="catalog-specimen-meta">--{token.name}</p>
                    <p className="catalog-token-usage">{token.usage}</p>
                </div>
            ))}
        </div>
    </main>
)

const meta: Meta<typeof SpaceAndShape> = { title: "Fundamentos/Espaço e forma", component: SpaceAndShape }

export default meta

export const Escalas: StoryObj<typeof SpaceAndShape> = {}
