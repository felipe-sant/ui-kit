import type * as KitEntry from "../../index.ts"
import type ServerSample from "../ServerSample.ts"

const kitServerSamples = {
    Badge: { props: { children: "Novo" } },
    Button: { props: { children: "Enviar" } },
    ButtonLink: { props: { href: "/guia", children: "Abrir guia" } },
    Chip: { props: { children: "TypeScript" } },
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
    Skeleton: { props: {} },
    SkipLink: { props: { targetId: "conteudo", children: "Pular para o conteúdo" } },
    Spinner: { props: {} },
    TextField: { props: { label: "Nome" } },
    VisuallyHidden: { props: { children: "Texto só para leitor de tela" } }
} satisfies Record<keyof typeof KitEntry, ServerSample>

export default kitServerSamples
