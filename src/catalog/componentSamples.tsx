import type ComponentSample from "./ComponentSample.ts"
import ButtonLink from "../components/ButtonLink.tsx"
import CopyButton from "../components/CopyButton.tsx"
import FallbackImage from "../components/FallbackImage.tsx"
import SkipLink from "../components/SkipLink.tsx"
import VisuallyHidden from "../components/VisuallyHidden.tsx"
import behaviorSamples from "./behaviorSamples.tsx"
import formSamples from "./formSamples.tsx"
import overlaySamples from "./overlaySamples.tsx"
import preferenceSamples from "./preferenceSamples.tsx"

const LOADED_IMAGE_SOURCE = `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="0 0 320 180"><rect width="320" height="180" fill="#7a5af8"/></svg>'
)}`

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
    },
    {
        name: "button-link",
        title: "ButtonLink",
        legend: "Link de verdade com a aparência do botão. O primeiro vai para um destino interno na mesma aba. Os outros dois são externos: abrem em outra aba e leem o aviso só no leitor de tela.",
        render: () => (
            <p style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
                <ButtonLink href="#componentes" variant="primary">
                    Interno principal
                </ButtonLink>
                <ButtonLink href="https://example.com" external externalNotice="abre em nova aba" variant="secondary">
                    Externo secundário
                </ButtonLink>
                <ButtonLink href="https://example.com" external externalNotice="abre em nova aba" variant="ghost" size="sm">
                    Externo discreto
                </ButtonLink>
            </p>
        )
    },
    {
        name: "copy-button-success",
        title: "CopyButton, cópia que dá certo",
        legend: "Clique para copiar o texto. O botão mostra o sucesso por 2,2 segundos, anuncia o resultado e volta ao texto inicial.",
        render: () => (
            <CopyButton text="Texto copiado pelo catálogo" successLabel="Copiado" failureLabel="Não foi possível copiar">
                Copiar texto
            </CopyButton>
        )
    },
    {
        name: "copy-button-failure",
        title: "CopyButton, cópia que falha",
        legend: "Aqui o catálogo recusa a cópia de propósito. Clique para ver a falha por 2,2 segundos antes de voltar ao texto inicial.",
        forceClipboardFailure: true,
        render: () => (
            <CopyButton text="Texto que não será copiado" successLabel="Copiado" failureLabel="Não foi possível copiar">
                Copiar texto
            </CopyButton>
        )
    },
    {
        name: "fallback-image-loaded",
        title: "FallbackImage, imagem que carrega",
        legend: "A imagem aparece normalmente, ocupando a largura disponível.",
        render: () => <FallbackImage src={LOADED_IMAGE_SOURCE} alt="Retângulo colorido de exemplo" />
    },
    {
        name: "fallback-image-broken",
        title: "FallbackImage, imagem que não carrega",
        legend: "O endereço não existe, então aparece o bloco liso de reserva no lugar da imagem.",
        render: () => <FallbackImage src="imagem-que-nao-existe.png" alt="Imagem que não existe" />
    },
    ...overlaySamples,
    ...formSamples,
    ...behaviorSamples,
    ...preferenceSamples
]

export default componentSamples
