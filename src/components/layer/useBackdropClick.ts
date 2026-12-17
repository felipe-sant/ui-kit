import { useRef, type MouseEvent } from "react"

type BackdropClickHandlers = {
    onMouseDown: (event: MouseEvent<HTMLElement>) => void
    onClick: (event: MouseEvent<HTMLElement>) => void
}

function useBackdropClick(
    onBackdropClick: () => void,
    isBackdrop: (target: EventTarget, currentTarget: EventTarget) => boolean
): BackdropClickHandlers {
    const pressStartedOnContent = useRef(false)

    function onMouseDown(event: MouseEvent<HTMLElement>): void {
        pressStartedOnContent.current = !isBackdrop(event.target, event.currentTarget)
    }

    function onClick(event: MouseEvent<HTMLElement>): void {
        const startedOnContent = pressStartedOnContent.current
        pressStartedOnContent.current = false

        if (isBackdrop(event.target, event.currentTarget) && !startedOnContent) {
            onBackdropClick()
        }
    }

    return { onMouseDown, onClick }
}

export default useBackdropClick
