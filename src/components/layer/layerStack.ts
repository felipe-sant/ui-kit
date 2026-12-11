type Layer = {
    element: HTMLElement
    requestClose: () => void
}

const FOCUSABLE_SELECTOR = [
    "a[href]",
    "button:not([disabled])",
    'input:not([disabled]):not([type="hidden"])',
    "select:not([disabled])",
    "textarea:not([disabled])",
    '[tabindex]:not([tabindex="-1"])'
].join(", ")

const SCROLL_LOCK_CLASS = "uk-scroll-locked"

const stack: Layer[] = []
let pageWasLockedBeforeLayers = false
const inertBeforeLayers = new Map<Element, boolean>()

function getFocusableElements(container: HTMLElement): HTMLElement[] {
    return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
}

function restoreInert(element: Element): void {
    const wasInert = inertBeforeLayers.get(element)
    if (wasInert === false) {
        element.removeAttribute("inert")
    }
    inertBeforeLayers.delete(element)
}

function applyInert(): void {
    const top = stack.at(-1)

    for (const element of Array.from(inertBeforeLayers.keys())) {
        if (top === undefined || element === top.element) {
            restoreInert(element)
        }
    }

    if (top === undefined) {
        return
    }

    for (const child of Array.from(document.body.children)) {
        if (child === top.element) {
            continue
        }
        if (!inertBeforeLayers.has(child)) {
            inertBeforeLayers.set(child, child.hasAttribute("inert"))
        }
        child.setAttribute("inert", "")
    }
}

function trapTab(layer: Layer, event: KeyboardEvent): void {
    const focusable = getFocusableElements(layer.element)
    const first = focusable[0]
    const last = focusable.at(-1)
    const active = document.activeElement

    if (first === undefined || last === undefined) {
        event.preventDefault()
        return
    }

    if (!layer.element.contains(active)) {
        event.preventDefault()
        first.focus()
        return
    }

    const isOutsideTabOrder = active instanceof HTMLElement && !focusable.includes(active)

    if (event.shiftKey && (active === first || isOutsideTabOrder)) {
        event.preventDefault()
        last.focus()
    } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
    }
}

function handleKeyDown(event: KeyboardEvent): void {
    const top = stack.at(-1)

    if (top === undefined) {
        return
    }

    if (event.key === "Escape") {
        top.requestClose()
    } else if (event.key === "Tab") {
        trapTab(top, event)
    }
}

function restoreFocus(opener: Element | null): void {
    if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus()
    }
}

function registerLayer(layer: Layer, opener: Element | null, initialFocus: HTMLElement | null): () => void {
    if (stack.length === 0) {
        document.addEventListener("keydown", handleKeyDown)
        pageWasLockedBeforeLayers = document.body.classList.contains(SCROLL_LOCK_CLASS)
        document.body.classList.add(SCROLL_LOCK_CLASS)
    }
    stack.push(layer)
    applyInert()
    const target = initialFocus ?? getFocusableElements(layer.element)[0]
    target?.focus()

    return () => {
        stack.splice(stack.indexOf(layer), 1)
        applyInert()
        if (stack.length === 0) {
            document.removeEventListener("keydown", handleKeyDown)
            if (!pageWasLockedBeforeLayers) {
                document.body.classList.remove(SCROLL_LOCK_CLASS)
            }
        }
        restoreFocus(opener)
    }
}

function isTopLayer(element: HTMLElement): boolean {
    return stack.at(-1)?.element === element
}

export { isTopLayer }
export default registerLayer
