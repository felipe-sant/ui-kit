import { useState, type ComponentProps, type ReactElement } from "react"
import Button from "../components/Button.tsx"
import DropdownMenu from "../components/DropdownMenu.tsx"
import Lightbox from "../components/Lightbox.tsx"
import Modal from "../components/Modal.tsx"
import type ComponentSample from "./ComponentSample.ts"

const buildSwatch = (color: string, width = 640, height = 360): string =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${color}"/></svg>`
    )}`

const BROKEN_IMAGE_SOURCE = "data:image/png;base64,invalido"

const reservedLightboxImages = [
    {
        src: buildSwatch("#7a5af8", 640, 360),
        alt: "Retângulo largo roxo de exemplo",
        caption: "Imagem larga com legenda curta",
        aspectRatio: 16 / 9
    },
    {
        src: buildSwatch("#2e90fa", 480, 640),
        alt: "Retângulo em pé azul de exemplo",
        caption:
            "Imagem em pé com uma legenda bem mais longa que as outras, que ocupa várias linhas e leva uma palavra comprida como Pneumoultramicroscopicossilicovulcanoconiose no meio do texto",
        aspectRatio: 3 / 4
    },
    { src: buildSwatch("#12b76a", 400, 400), alt: "Quadrado verde de exemplo sem proporção informada" },
    {
        src: BROKEN_IMAGE_SOURCE,
        alt: "Imagem que não carrega",
        caption: "Imagem que não carrega, com a área reservada mantida",
        aspectRatio: 16 / 9
    }
]

const lightboxImages = [
    { src: buildSwatch("#7a5af8"), alt: "Retângulo roxo de exemplo", caption: "Primeira imagem" },
    { src: buildSwatch("#2e90fa"), alt: "Retângulo azul de exemplo", caption: "Segunda imagem" },
    { src: buildSwatch("#12b76a"), alt: "Retângulo verde de exemplo", caption: "Terceira imagem" }
]

const menuItems = [
    { id: "edit", label: "Editar" },
    { id: "duplicate", label: "Duplicar" },
    { id: "delete", label: "Excluir" }
]

const ModalExample = (): ReactElement => {
    const [open, setOpen] = useState(false)

    return (
        <>
            <Button onClick={() => setOpen(true)}>Abrir diálogo</Button>
            <Modal
                open={open}
                onClose={() => setOpen(false)}
                title="Exemplo de diálogo"
                closeLabel="Fechar"
                footer={<Button onClick={() => setOpen(false)}>Entendi</Button>}
            >
                Aperte Esc, clique fora da caixa ou use o botão de fechar.
            </Modal>
        </>
    )
}

type LightboxExampleProps = {
    images: ComponentProps<typeof Lightbox>["images"]
    openLabel: string
    dialogLabel: string
}

const LightboxExample = ({ images, openLabel, dialogLabel }: LightboxExampleProps): ReactElement => {
    const [open, setOpen] = useState(false)
    const [index, setIndex] = useState(0)

    return (
        <>
            <Button
                onClick={() => {
                    setIndex(0)
                    setOpen(true)
                }}
            >
                {openLabel}
            </Button>
            <Lightbox
                open={open}
                onClose={() => setOpen(false)}
                images={images}
                index={index}
                onIndexChange={setIndex}
                label={dialogLabel}
                closeLabel="Fechar"
                previousLabel="Imagem anterior"
                nextLabel="Próxima imagem"
                counterLabel={(position, total) => `${position} de ${total}`}
            />
        </>
    )
}

const DropdownMenuExample = (): ReactElement => {
    const [chosenLabel, setChosenLabel] = useState("")

    return (
        <>
            <DropdownMenu
                label="Ações"
                items={menuItems}
                onSelect={(id) => setChosenLabel(menuItems.find((item) => item.id === id)?.label ?? "")}
            />
            <p role="status">{chosenLabel === "" ? "" : `Opção escolhida: ${chosenLabel}`}</p>
        </>
    )
}

const overlaySamples: ComponentSample[] = [
    {
        name: "modal",
        title: "Modal",
        legend: "Abre uma janela sobre a página. O foco fica preso nela, e ela fecha com Esc, com o clique fora da caixa ou com o botão de fechar.",
        render: () => <ModalExample />
    },
    {
        name: "lightbox",
        title: "Lightbox",
        legend: "Amplia imagens, uma por vez. Troque com os botões ou com as setas do teclado, em ciclo. Feche com Esc ou clicando no fundo.",
        render: () => (
            <LightboxExample images={lightboxImages} openLabel="Abrir ampliação" dialogLabel="Galeria de exemplo" />
        )
    },
    {
        name: "lightbox-reserve",
        title: "Lightbox com espaço reservado",
        legend: "Cada imagem informa a proporção e a caixa não pula ao trocar de imagem: a legenda longa, a imagem em pé, a imagem sem proporção, a sem legenda e a que não carrega ocupam sempre a mesma área. Passe pelas quatro imagens para ver.",
        render: () => (
            <LightboxExample
                images={reservedLightboxImages}
                openLabel="Abrir ampliação com reserva de espaço"
                dialogLabel="Galeria com reserva de espaço"
            />
        )
    },
    {
        name: "dropdown-menu",
        title: "DropdownMenu",
        legend: "Abre uma lista de ações. Ande pelas opções com as setas, escolha com Enter, Espaço ou clique e feche com Esc.",
        render: () => <DropdownMenuExample />
    }
]

export default overlaySamples
