import { useState, type ReactElement } from "react"
import AsyncSection from "../components/AsyncSection.tsx"
import Button from "../components/Button.tsx"
import Reveal from "../components/Reveal.tsx"
import Section from "../components/Section.tsx"
import Skeleton from "../components/Skeleton.tsx"
import SkeletonSwap from "../components/SkeletonSwap.tsx"
import StateCard from "../components/StateCard.tsx"
import type ComponentSample from "./ComponentSample.ts"

type SwapStatus = "loading" | "error" | "ready"

type SwapOption = { status: SwapStatus; label: string }

const swapOptions: SwapOption[] = [
    { status: "loading", label: "Carregando" },
    { status: "error", label: "Erro" },
    { status: "ready", label: "Dados" }
]

type AsyncView = "loading" | "error" | "errorWithData" | "ready"

const asyncOptions: { view: AsyncView; label: string }[] = [
    { view: "loading", label: "Carregando" },
    { view: "error", label: "Erro" },
    { view: "errorWithData", label: "Erro com dados anteriores" },
    { view: "ready", label: "Dados" }
]

const RevealExample = (): ReactElement => {
    const [round, setRound] = useState(0)

    return (
        <>
            <div className="catalog-sample-actions">
                <Button variant="secondary" onClick={() => setRound((current) => current + 1)}>
                    Repetir
                </Button>
            </div>
            <div className="catalog-reveal-box" key={round} role="region" aria-label="Caixa de exemplo com rolagem" tabIndex={0}>
                <p>Role esta caixa para baixo.</p>
                <div className="catalog-reveal-spacer" />
                <Reveal step={0}>
                    <p>Primeiro item, sem atraso.</p>
                </Reveal>
                <Reveal step={1}>
                    <p>Segundo item, com um passo de atraso.</p>
                </Reveal>
                <Reveal step={2}>
                    <p>Terceiro item, com dois passos de atraso.</p>
                </Reveal>
            </div>
        </>
    )
}

const StatusButtons = ({ status, onChange }: { status: SwapStatus; onChange: (next: SwapStatus) => void }): ReactElement => (
    <div className="catalog-sample-actions">
        {swapOptions.map((option) => (
            <Button key={option.status} variant="secondary" aria-pressed={status === option.status} onClick={() => onChange(option.status)}>
                {option.label}
            </Button>
        ))}
    </div>
)

const SkeletonSwapExample = (): ReactElement => {
    const [status, setStatus] = useState<SwapStatus>("loading")

    return (
        <>
            <StatusButtons status={status} onChange={setStatus} />
            <SkeletonSwap
                status={status}
                loadingLabel="Carregando o exemplo"
                skeleton={
                    <div className="catalog-skeleton-stack">
                        <Skeleton shape="title" width="medium" />
                        <Skeleton />
                        <Skeleton width="short" />
                    </div>
                }
                error={<StateCard variant="error" title="Não foi possível carregar" description="Escolha Carregando para tentar de novo." icon="alert" />}
            >
                <p>Dados carregados com sucesso.</p>
            </SkeletonSwap>
        </>
    )
}

const AsyncSectionExample = (): ReactElement => {
    const [view, setView] = useState<AsyncView>("loading")
    const status = view === "errorWithData" ? "error" : view

    return (
        <>
            <div className="catalog-sample-actions">
                {asyncOptions.map((option) => (
                    <Button key={option.view} variant="secondary" aria-pressed={view === option.view} onClick={() => setView(option.view)}>
                        {option.label}
                    </Button>
                ))}
            </div>
            <AsyncSection
                headingId="catalog-async-section-example"
                title="Projetos recentes"
                headingLevel={3}
                hint="Escolha o estado pelos botões."
                status={status}
                skeleton={
                    <div className="catalog-skeleton-stack">
                        <Skeleton shape="title" width="medium" />
                        <Skeleton />
                        <Skeleton width="short" />
                    </div>
                }
                loadingLabel="Carregando os projetos"
                errorTitle="Não foi possível carregar os projetos"
                errorDescription="Confira a conexão e tente de novo."
                retryLabel="Tentar de novo"
                onRetry={() => setView("loading")}
            >
                {view === "ready" || view === "errorWithData" ? <p>Projetos carregados com sucesso.</p> : undefined}
            </AsyncSection>
        </>
    )
}

const StateCardExample = (): ReactElement => (
    <div className="catalog-state-grid">
        <StateCard
            variant="empty"
            title="Nenhum projeto ainda"
            description="Quando houver projetos, eles aparecem aqui."
            icon="file"
            action={<Button variant="secondary">Criar o primeiro</Button>}
        />
        <StateCard variant="error" title="Algo deu errado" description="Não foi possível carregar a lista." icon="alert" announce={false} />
        <StateCard variant="info" title="Tudo atualizado" description="Não há novidades por enquanto." icon="check" />
    </div>
)

const behaviorSamples: ComponentSample[] = [
    {
        name: "reveal",
        title: "Reveal",
        legend: "Os itens abaixo da parte visível da caixa entram na primeira vez que aparecem, subindo um pouco e com atraso crescente. Role a caixa para ver, e use Repetir para recomeçar. Com movimento reduzido, tudo aparece direto.",
        render: () => <RevealExample />
    },
    {
        name: "section",
        title: "Section",
        legend: "Um bloco de página com título no nível escolhido, aqui o 3, e uma dica abaixo dele. O leitor de tela anuncia o bloco como região com o título como nome.",
        render: () => (
            <Section headingId="catalog-section-example" title="Projetos em destaque" headingLevel={3} hint="Os trabalhos mais recentes ficam primeiro.">
                <p>O conteúdo da seção vem abaixo do título e da dica.</p>
            </Section>
        )
    },
    {
        name: "skeleton-swap",
        title: "SkeletonSwap",
        legend: "Mostra só um de três: o esqueleto enquanto carrega, o erro ou os dados. Escolha o estado pelos botões. Ao carregar, o leitor de tela é avisado, e o erro é anunciado como alerta.",
        render: () => <SkeletonSwapExample />
    },
    {
        name: "async-section",
        title: "AsyncSection",
        legend: "A seção com título que troca entre esqueleto, aviso de falha e dados. No erro com dados anteriores, o aviso aparece acima dos dados. Ao acionar Tentar de novo, o foco vai ao título; se falhar de novo, vai ao aviso.",
        render: () => <AsyncSectionExample />
    },
    {
        name: "state-card",
        title: "StateCard",
        legend: "O cartão dos estados vazio, erro e informação. O texto principal é obrigatório; o apoio, o ícone e a ação são opcionais. O erro é anunciado como alerta por padrão; aqui o anúncio está desligado para não interromper a leitura do catálogo.",
        render: () => <StateCardExample />
    }
]

export default behaviorSamples
