import { useEffect, useRef, type ReactElement } from "react"
import { createPortal } from "react-dom"
import IconButton from "./IconButton.tsx"
import { isTopLayer } from "./layer/layerStack.ts"
import useBackdropClick from "./layer/useBackdropClick.ts"
import useLayer from "./layer/useLayer.ts"
import usePortalTarget from "./layer/usePortalTarget.ts"

type LightboxImage = {
    src: string
    alt: string
    caption?: string
    aspectRatio?: number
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

function LightboxLayer({
    onClose,
    images,
    index,
    onIndexChange,
    label,
    closeLabel,
    previousLabel,
    nextLabel,
    counterLabel
}: LightboxLayerProps): ReactElement {
    const overlayRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const backdropHandlers = useBackdropClick(
        onClose,
        (target, currentTarget) => target === currentTarget || target === contentRef.current
    )
    const current = images[index]
    const total = images.length
    const hasSeveralImages = total > 1
    const counterText = counterLabel(index + 1, total)
    const announcement = [counterText, current?.caption].filter(Boolean).join(" ")

    useLayer(overlayRef, onClose)

    function goTo(step: number): void {
        onIndexChange((index + step + total) % total)
    }

    useEffect(() => {
        if (!hasSeveralImages) {
            return
        }

        function handleKeyDown(event: KeyboardEvent): void {
            if (overlayRef.current === null || !isTopLayer(overlayRef.current)) {
                return
            }
            if (event.key === "ArrowRight") {
                goTo(1)
            } else if (event.key === "ArrowLeft") {
                goTo(-1)
            }
        }

        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    })

    return (
        <div ref={overlayRef} className="uk-lightbox" {...backdropHandlers}>
            <div ref={contentRef} role="dialog" aria-modal="true" aria-label={label} className="uk-lightbox__content">
                <IconButton icon="close" label={closeLabel} className="uk-lightbox__close" onClick={onClose} />
                {hasSeveralImages && (
                    <IconButton
                        icon="chevronLeft"
                        label={previousLabel}
                        className="uk-lightbox__previous"
                        onClick={() => goTo(-1)}
                    />
                )}
                {hasSeveralImages && (
                    <IconButton icon="chevronRight" label={nextLabel} className="uk-lightbox__next" onClick={() => goTo(1)} />
                )}
                <figure className="uk-lightbox__figure">
                    <img src={current?.src} alt={current?.alt} className="uk-lightbox__image" />
                    {current?.caption !== undefined && (
                        <figcaption className="uk-lightbox__caption">{current.caption}</figcaption>
                    )}
                </figure>
                {hasSeveralImages && (
                    <>
                        <p className="uk-lightbox__counter" aria-hidden="true">
                            {counterText}
                        </p>
                        <div className="uk-visually-hidden" aria-live="polite" aria-atomic="true">
                            {announcement}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default Lightbox
