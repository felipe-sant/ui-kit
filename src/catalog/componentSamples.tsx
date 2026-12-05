import type ComponentSample from "./ComponentSample.ts"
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
    }
]

export default componentSamples
