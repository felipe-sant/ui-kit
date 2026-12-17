import type * as KitEntry from "../../index.ts"
import type ServerSample from "../ServerSample.ts"

const kitServerSamples = {
    AsyncSection: {
        props: {
            headingId: "projetos",
            title: "Projetos",
            headingLevel: 2,
            status: "ready",
            skeleton: "Esqueleto",
            errorTitle: "Não foi possível carregar",
            retryLabel: "Tentar de novo",
            onRetry: () => {},
            children: "Dados"
        }
    },
    Badge: { props: { children: "Novo" } },
    Button: { props: { children: "Enviar" } },
    ButtonLink: { props: { href: "/guia", children: "Abrir guia" } },
    Chip: { props: { children: "TypeScript" } },
    ChipsSkeleton: { props: {} },
    CopyButton: {
        props: { text: "oi@exemplo.com", successLabel: "Copiado", failureLabel: "Falhou", children: "Copiar" }
    },
    DropdownMenu: {
        props: {
            label: "Ações",
            items: [
                { id: "editar", label: "Editar" },
                { id: "excluir", label: "Excluir" }
            ],
            onSelect: () => {}
        }
    },
    FallbackImage: { props: { src: "/foto.png", alt: "Foto" } },
    FilterGroup: { props: { label: "Tecnologias", options: [{ value: "ts", label: "TypeScript" }, { value: "css", label: "CSS" }], value: ["ts"], onChange: () => {} } },
    Icon: { props: { name: "search" } },
    IconButton: { props: { icon: "close", label: "Fechar" } },
    Lightbox: {
        props: {
            open: true,
            onClose: () => {},
            images: [
                { src: "/um.jpg", alt: "Primeira vista" },
                { src: "/dois.jpg", alt: "Segunda vista" }
            ],
            index: 0,
            onIndexChange: () => {},
            label: "Galeria ampliada",
            closeLabel: "Fechar galeria",
            previousLabel: "Imagem anterior",
            nextLabel: "Próxima imagem",
            counterLabel: (position: number, total: number) => `${position} de ${total}`
        },
        emptyOnServer: true
    },
    LoadError: {
        props: { title: "Não foi possível carregar", retryLabel: "Tentar de novo", onRetry: () => {} }
    },
    Modal: {
        props: {
            open: true,
            onClose: () => {},
            title: "Título do diálogo",
            closeLabel: "Fechar diálogo",
            children: "Conteúdo do diálogo"
        },
        emptyOnServer: true
    },
    MotionToggle: { props: { value: "system", onChange: () => {}, label: "Reduzir movimento" } },
    RadioChipGroup: { props: { legend: "Ordem", options: [{ value: "ts", label: "TypeScript" }, { value: "css", label: "CSS" }], value: "ts", onChange: () => {} } },
    Reveal: { props: { children: "Conteúdo que entra ao rolar" } },
    SearchInput: {
        props: { label: "Buscar", clearLabel: "Limpar busca", value: "", onChange: () => {} }
    },
    Section: { props: { headingId: "projetos", title: "Projetos", headingLevel: 2, children: "Conteúdo da seção" } },
    Skeleton: { props: {} },
    SkeletonSwap: { props: { status: "ready", skeleton: "Esqueleto", error: "Erro", children: "Dados" } },
    SkipLink: { props: { targetId: "conteudo", children: "Pular para o conteúdo" } },
    Spinner: { props: {} },
    StateCard: { props: { variant: "empty", title: "Nada por aqui" } },
    TextField: { props: { label: "Nome" } },
    ThemeToggle: {
        props: {
            value: "system",
            onChange: () => {},
            label: "Tema",
            lightLabel: "Claro",
            darkLabel: "Escuro",
            systemLabel: "Sistema"
        }
    },
    VisuallyHidden: { props: { children: "Texto só para leitor de tela" } }
} satisfies Record<keyof typeof KitEntry, ServerSample>

export default kitServerSamples
