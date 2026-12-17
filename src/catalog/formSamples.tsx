import { useState, type ReactElement } from "react"
import ChipsSkeleton from "../components/ChipsSkeleton.tsx"
import FilterGroup from "../components/FilterGroup.tsx"
import LoadError from "../components/LoadError.tsx"
import RadioChipGroup from "../components/RadioChipGroup.tsx"
import SearchInput from "../components/SearchInput.tsx"
import type ComponentSample from "./ComponentSample.ts"

const CUSTOM_SKELETON_CHIP_COUNT = 6

const areaOptions = [
    { value: "web", label: "Web" },
    { value: "mobile", label: "Mobile" },
    { value: "api", label: "API" },
    { value: "design", label: "Design" }
]

const technologyOptions = [
    { value: "react", label: "React" },
    { value: "typescript", label: "TypeScript" },
    { value: "node", label: "Node.js" },
    { value: "css", label: "CSS" },
    { value: "html", label: "HTML" },
    { value: "postgres", label: "PostgreSQL" },
    { value: "docker", label: "Docker" },
    { value: "git", label: "Git" },
    { value: "testing", label: "Testes automatizados" },
    { value: "accessibility", label: "Acessibilidade" }
]

const languageOptions = [
    { value: "pt", label: "Português" },
    { value: "en", label: "Inglês" },
    { value: "es", label: "Espanhol" }
]

const FilterGroupExample = (): ReactElement => {
    const [active, setActive] = useState(["web", "api"])

    return <FilterGroup label="Filtrar por área" options={areaOptions} value={active} onChange={setActive} />
}

const SingleFilterGroupExample = (): ReactElement => {
    const [active, setActive] = useState("web")

    return <FilterGroup label="Filtrar por área, uma de cada vez" options={areaOptions} selection="single" value={active} onChange={setActive} />
}

const OptionalSingleFilterGroupExample = (): ReactElement => {
    const [active, setActive] = useState<string>()

    return (
        <FilterGroup
            label="Filtrar por área, uma de cada vez ou nenhuma"
            options={areaOptions}
            selection="single"
            allowNone
            value={active}
            onChange={setActive}
        />
    )
}

const ScrollingFilterGroupExample = (): ReactElement => {
    const [active, setActive] = useState<string[]>([])

    return <FilterGroup label="Filtrar por tecnologia, em uma linha" options={technologyOptions} layout="scroll" value={active} onChange={setActive} />
}

const RadioChipGroupExample = (): ReactElement => {
    const [language, setLanguage] = useState("pt")

    return <RadioChipGroup legend="Idioma" name="catalog-language-required" options={languageOptions} value={language} onChange={setLanguage} />
}

const OptionalRadioChipGroupExample = (): ReactElement => {
    const [language, setLanguage] = useState<string>()

    return (
        <RadioChipGroup
            legend="Idioma (opcional)"
            name="catalog-language-optional"
            options={languageOptions}
            allowNone
            value={language}
            onChange={setLanguage}
        />
    )
}

const LoadErrorExample = ({ description }: { description?: string }): ReactElement => {
    const [attempts, setAttempts] = useState(0)

    return (
        <>
            <LoadError
                title="Não foi possível carregar os projetos"
                description={description}
                retryLabel="Tentar de novo"
                onRetry={() => setAttempts((current) => current + 1)}
                announce={false}
            />
            <p role="status">{`Tentativas: ${attempts}`}</p>
        </>
    )
}

const SearchInputExample = ({ initialValue, id }: { initialValue: string; id: string }): ReactElement => {
    const [query, setQuery] = useState(initialValue)

    return (
        <SearchInput
            id={id}
            label="Buscar projetos"
            clearLabel="Limpar busca"
            placeholder="Buscar projetos"
            value={query}
            onChange={setQuery}
        />
    )
}

const formSamples: ComponentSample[] = [
    {
        name: "filter-group",
        title: "FilterGroup",
        legend: "Botões que ligam e desligam filtros. Vários podem ficar ativos ao mesmo tempo, e o grupo pode ficar sem nenhum.",
        render: () => <FilterGroupExample />
    },
    {
        name: "filter-group-single",
        title: "FilterGroup, escolha única",
        legend: "Só um filtro fica ativo por vez. Começa com um ativo. Clicar em outro troca o ativo, e clicar no ativo não muda nada.",
        render: () => <SingleFilterGroupExample />
    },
    {
        name: "filter-group-single-optional",
        title: "FilterGroup, escolha única com nenhum permitido",
        legend: "Começa sem filtro ativo. Só um fica ativo por vez, e clicar no ativo o desliga.",
        render: () => <OptionalSingleFilterGroupExample />
    },
    {
        name: "filter-group-scroll",
        title: "FilterGroup, em uma linha que rola",
        legend: "Os filtros ficam em uma linha só. Estreite a janela e role para os lados, ou use a tecla Tab para ver o filtro focado aparecer.",
        render: () => <ScrollingFilterGroupExample />
    },
    {
        name: "radio-chip-group",
        title: "RadioChipGroup, sempre uma opção marcada",
        legend: "Opções de escolha única em forma de chip. Clique para trocar ou use as setas. Sempre há uma opção marcada.",
        render: () => <RadioChipGroupExample />
    },
    {
        name: "radio-chip-group-optional",
        title: "RadioChipGroup, nenhuma opção permitida",
        legend: "Começa sem opção marcada. Clique na opção marcada, ou aperte Espaço nela, para desmarcar.",
        render: () => <OptionalRadioChipGroupExample />
    },
    {
        name: "load-error",
        title: "LoadError, com descrição",
        legend: "Aviso de falha com título, descrição e botão de nova tentativa. Cada clique em tentar de novo soma uma tentativa abaixo.",
        render: () => <LoadErrorExample description="Verifique a conexão e tente novamente." />
    },
    {
        name: "load-error-without-description",
        title: "LoadError, sem descrição",
        legend: "Sem descrição, o aviso mostra só o título e o botão de nova tentativa.",
        render: () => <LoadErrorExample />
    },
    {
        name: "chips-skeleton",
        title: "ChipsSkeleton, número padrão",
        legend: "Fileira de chips de carregamento. Sem escolher o número, mostra 3.",
        render: () => <ChipsSkeleton />
    },
    {
        name: "chips-skeleton-custom-count",
        title: "ChipsSkeleton, outro número",
        legend: "O número de chips vem por propriedade, com teto de 12. Aqui são 6.",
        render: () => <ChipsSkeleton count={CUSTOM_SKELETON_CHIP_COUNT} />
    },
    {
        name: "search-input-empty",
        title: "SearchInput, vazio",
        legend: "Campo de busca. Digite para ver o botão de limpar aparecer.",
        render: () => <SearchInputExample id="catalog-search-empty" initialValue="" />
    },
    {
        name: "search-input-filled",
        title: "SearchInput, preenchido",
        legend: "Com texto, o botão de limpar aparece. Ao limpar, o campo esvazia e recebe o foco de volta.",
        render: () => <SearchInputExample id="catalog-search-filled" initialValue="react" />
    }
]

export default formSamples
