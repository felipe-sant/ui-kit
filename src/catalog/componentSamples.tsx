import type ComponentSample from "./ComponentSample.ts"
import SkipLink from "../components/SkipLink.tsx"
import VisuallyHidden from "../components/VisuallyHidden.tsx"

const componentSamples: ComponentSample[] = [
    {
        name: "visually-hidden",
        title: "VisuallyHidden",
        legend: "O texto fica fora da vista e só o leitor de tela lê. Aqui há um texto escondido logo depois desta frase.",
        render: () => (
            <p>
                Texto visível
                <VisuallyHidden>Texto lido só pelo leitor de tela</VisuallyHidden>
            </p>
        )
    },
    {
        name: "skip-link",
        title: "SkipLink",
        legend: "Fica fora da vista até receber foco. Clique no texto abaixo e aperte Tab para ver o link aparecer no canto da página.",
        render: () => (
            <>
                <p>Clique aqui e aperte Tab</p>
                <SkipLink targetId="componentes">Pular para os componentes</SkipLink>
            </>
        )
    }
]

export default componentSamples
