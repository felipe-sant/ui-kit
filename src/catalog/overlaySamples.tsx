import { useState, type ReactElement } from "react"
import Button from "../components/Button.tsx"
import DropdownMenu from "../components/DropdownMenu.tsx"
import Lightbox from "../components/Lightbox.tsx"
import Modal from "../components/Modal.tsx"
import type ComponentSample from "./ComponentSample.ts"

const buildSwatch = (color: string): string =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="${color}"/></svg>`
    )}`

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

const LightboxExample = (): ReactElement => {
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
                Abrir ampliação
            </Button>
            <Lightbox
                open={open}
                onClose={() => setOpen(false)}
                images={lightboxImages}
                index={index}
                onIndexChange={setIndex}
                label="Galeria de exemplo"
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
        render: () => <LightboxExample />
    },
    {
        name: "dropdown-menu",
        title: "DropdownMenu",
        legend: "Abre uma lista de ações. Ande pelas opções com as setas, escolha com Enter, Espaço ou clique e feche com Esc.",
        render: () => <DropdownMenuExample />
    }
]

export default overlaySamples
