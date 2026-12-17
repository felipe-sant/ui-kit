import { useSyncExternalStore, type ReactElement } from "react"
import MotionToggle from "../components/MotionToggle.tsx"
import type MotionValue from "../components/preference/MotionValue.ts"
import type ThemeValue from "../components/preference/ThemeValue.ts"
import ThemeToggle from "../components/ThemeToggle.tsx"
import type ComponentSample from "./ComponentSample.ts"
import type { PreferenceStore } from "./createPreferenceStore.ts"
import { catalogMotionStore, catalogThemeStore } from "./preferenceStores.ts"

type Variant = "icon" | "labeled"

const themeNames: Record<ThemeValue, string> = {
    light: "claro",
    dark: "escuro",
    system: "sistema"
}

const motionNames: Record<MotionValue, string> = {
    reduced: "reduzido",
    full: "normal",
    system: "sistema"
}

const usePreference = <Value,>(store: PreferenceStore<Value>): Value =>
    useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot)

const ThemeToggleExample = ({ variant }: { variant: Variant }): ReactElement => {
    const value = usePreference(catalogThemeStore)

    return (
        <>
            <ThemeToggle
                value={value}
                onChange={catalogThemeStore.set}
                label="Tema"
                lightLabel="Claro"
                darkLabel="Escuro"
                systemLabel="Sistema"
                variant={variant}
            />
            <p>Escolha atual: {themeNames[value]}</p>
        </>
    )
}

const MotionToggleExample = ({ variant }: { variant: Variant }): ReactElement => {
    const value = usePreference(catalogMotionStore)

    return (
        <>
            <MotionToggle value={value} onChange={catalogMotionStore.set} label="Movimento reduzido" variant={variant} />
            <p>Escolha atual: {motionNames[value]}</p>
        </>
    )
}

const HeaderThemeToggle = (): ReactElement => {
    const value = usePreference(catalogThemeStore)

    return (
        <ThemeToggle
            value={value}
            onChange={catalogThemeStore.set}
            label="Tema"
            lightLabel="Claro"
            darkLabel="Escuro"
            systemLabel="Sistema"
        />
    )
}

const catalogHeaderThemeSample: ComponentSample = {
    name: "catalog-header-theme",
    title: "Tema do catálogo",
    legend: "Controle de tema do cabeçalho do catálogo.",
    render: () => <HeaderThemeToggle />
}

const preferenceSamples: ComponentSample[] = [
    {
        name: "theme-toggle-icon",
        title: "ThemeToggle, só ícone",
        legend: "Três opções de escolha única: claro, escuro e sistema. Escolher muda o tema desta página; sistema deixa valer a preferência do computador. Use Tab para entrar no grupo e as setas, Home e End para trocar de opção.",
        render: () => <ThemeToggleExample variant="icon" />
    },
    {
        name: "theme-toggle-labeled",
        title: "ThemeToggle, ícone e texto",
        legend: "O mesmo controle com o nome de cada opção ao lado do ícone. A escolha é a mesma da amostra de só ícone e do cabeçalho.",
        render: () => <ThemeToggleExample variant="labeled" />
    },
    {
        name: "motion-toggle-icon",
        title: "MotionToggle, só ícone",
        legend: "Botão que liga e desliga o movimento reduzido desta página. Com o sistema já pedindo movimento reduzido, ele começa pressionado.",
        render: () => <MotionToggleExample variant="icon" />
    },
    {
        name: "motion-toggle-labeled",
        title: "MotionToggle, ícone e texto",
        legend: "O mesmo botão com o nome ao lado do ícone. A escolha é a mesma da amostra de só ícone.",
        render: () => <MotionToggleExample variant="labeled" />
    }
]

export { catalogHeaderThemeSample }
export default preferenceSamples
