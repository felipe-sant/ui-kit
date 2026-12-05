import type { ReactElement } from "react"
import { createPortal } from "react-dom"
import IconButton from "./IconButton.tsx"
import usePortalTarget from "./layer/usePortalTarget.ts"

type LightboxImage = {
    src: string
    alt: string
    caption?: string
}

type LightboxProps = {
    open: boolean
    onClose: () => void
    images: LightboxImage[]
    index: number
    onIndexChange: (index: number) => void
    label: string
    closeLabel: string
    previousLabel: string
    nextLabel: string
    counterLabel: (position: number, total: number) => string
}

function clampIndex(index: number, total: number): number {
    return Math.min(Math.max(index, 0), total - 1)
}

function Lightbox({ open, images, index, ...layerProps }: LightboxProps): ReactElement | null {
    const portalTarget = usePortalTarget()

    if (!open || images.length === 0 || portalTarget === null) {
        return null
    }

    return createPortal(<LightboxLayer images={images} index={clampIndex(index, images.length)} {...layerProps} />, portalTarget)
}

type LightboxLayerProps = Omit<LightboxProps, "open">

function LightboxLayer({ onClose, images, index, label, closeLabel }: LightboxLayerProps): ReactElement {
    const current = images[index]

    return (
        <div className="uk-lightbox">
            <div role="dialog" aria-modal="true" aria-label={label} className="uk-lightbox__content">
                <IconButton icon="close" label={closeLabel} className="uk-lightbox__close" onClick={onClose} />
                <figure className="uk-lightbox__figure">
                    <img src={current?.src} alt={current?.alt} className="uk-lightbox__image" />
                    {current?.caption !== undefined && (
                        <figcaption className="uk-lightbox__caption">{current.caption}</figcaption>
                    )}
                </figure>
            </div>
        </div>
    )
}

export default Lightbox
