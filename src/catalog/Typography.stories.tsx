import type { Meta, StoryObj } from "@storybook/react-vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import TextSpecimen from "./TextSpecimen.tsx"

const Typography = () => (
    <main className="catalog-page">
        <h1 className="catalog-title">Tipografia</h1>
        <p className="catalog-intro">Cada estilo é mostrado com a fonte, o tamanho, a linha e o peso definidos nos tokens.</p>
        {tokens.type.groups.map((group) => (
            <section key={group.name}>
                <h2 className="catalog-section-title">{group.name}</h2>
                {group.styles.map((style) => (
                    <TextSpecimen
                        key={style.name}
                        name={style.name}
                        family={group.family}
                        fontSize={style.fontSize}
                        lineHeight={style.lineHeight}
                        fontWeight={style.fontWeight}
                        letterSpacing={style.letterSpacing}
                        usage={style.usage}
                    />
                ))}
            </section>
        ))}
    </main>
)

const meta: Meta<typeof Typography> = { title: "Fundamentos/Tipografia", component: Typography }

export default meta

export const Escala: StoryObj<typeof Typography> = {}
