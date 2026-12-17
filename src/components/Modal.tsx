import { useId, useRef, type ReactElement, type ReactNode } from "react"
import { createPortal } from "react-dom"
import IconButton from "./IconButton.tsx"
import useBackdropClick from "./layer/useBackdropClick.ts"
import useLayer from "./layer/useLayer.ts"
import usePortalTarget from "./layer/usePortalTarget.ts"

type ModalProps = {
    open: boolean
    onClose: () => void
    title: string
    closeLabel: string
    children: ReactNode
    footer?: ReactNode
}

function Modal({ open, ...layerProps }: ModalProps): ReactElement | null {
    const portalTarget = usePortalTarget()

    if (!open || portalTarget === null) {
        return null
    }

    return createPortal(<ModalLayer {...layerProps} />, portalTarget)
}

function ModalLayer({ onClose, title, closeLabel, children, footer }: Omit<ModalProps, "open">): ReactElement {
    const titleId = useId()
    const overlayRef = useRef<HTMLDivElement>(null)
    const titleRef = useRef<HTMLHeadingElement>(null)
    const backdropHandlers = useBackdropClick(onClose, (target, currentTarget) => target === currentTarget)

    useLayer(overlayRef, onClose, titleRef)

    return (
        <div ref={overlayRef} className="uk-modal" {...backdropHandlers}>
            <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="uk-modal__box">
                <div className="uk-modal__header">
                    <h2 id={titleId} ref={titleRef} tabIndex={-1} className="uk-modal__title">
                        {title}
                    </h2>
                    <IconButton icon="close" label={closeLabel} className="uk-modal__close" onClick={onClose} />
                </div>
                <div className="uk-modal__body">{children}</div>
                {footer !== undefined && <div className="uk-modal__footer">{footer}</div>}
            </div>
        </div>
    )
}

export default Modal
