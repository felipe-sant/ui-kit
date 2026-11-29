import type { Meta, StoryObj } from "@storybook/react-vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import ColorSwatch from "./ColorSwatch.tsx"
import colorGroupLabels from "./colorGroupLabels.ts"
import groupTokensByPrefix from "./groupTokensByPrefix.ts"

const colorGroups = groupTokensByPrefix(tokens.color.tokens)

const Colors = () => (
    <main className="catalog-page">
        <h1 className="catalog-title">Cores</h1>
        <p className="catalog-intro">
            Cada cor mostra o valor nos dois temas. Use o controle de tema na barra para alternar a tela inteira.
        </p>
        {colorGroups.map((group) => (
            <section key={group.prefix}>
                <h2 className="catalog-section-title">{colorGroupLabels[group.prefix] ?? group.prefix}</h2>
                <div className="catalog-grid">
                    {group.tokens.map((token) => (
                        <ColorSwatch
                            key={token.name}
                            name={token.name}
                            usage={token.usage}
                            light={token.value.light}
                            dark={token.value.dark}
                        />
                    ))}
                </div>
            </section>
        ))}
    </main>
)

const meta: Meta<typeof Colors> = { title: "Fundamentos/Cores", component: Colors }

export default meta

export const Papeis: StoryObj<typeof Colors> = {}
