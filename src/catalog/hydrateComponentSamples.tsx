import { hydrateRoot } from "react-dom/client"
import type ComponentSample from "./ComponentSample.ts"

const refusingClipboard = { writeText: () => Promise.reject(new Error("Cópia recusada de propósito")) }

const forceClipboardFailureOnClick = (container: Element): (() => void) => {
    let originalDescriptor: PropertyDescriptor | undefined
    container.addEventListener(
        "click",
        () => {
            originalDescriptor = Object.getOwnPropertyDescriptor(navigator, "clipboard")
            Object.defineProperty(navigator, "clipboard", { value: refusingClipboard, configurable: true })
        },
        true
    )
    return () =>
        container.addEventListener("click", () => {
            if (originalDescriptor) {
                Object.defineProperty(navigator, "clipboard", originalDescriptor)
            } else {
                Reflect.deleteProperty(navigator, "clipboard")
            }
        })
}

const hydrateComponentSamples = (root: Document, samples: ComponentSample[]): void => {
    root.querySelectorAll("[data-component-sample]").forEach((container) => {
        const sample = samples.find(({ name }) => name === container.getAttribute("data-component-sample"))
        if (!sample) {
            return
        }
        const restoreClipboardAfterClick = sample.forceClipboardFailure ? forceClipboardFailureOnClick(container) : undefined
        hydrateRoot(container, sample.render())
        restoreClipboardAfterClick?.()
    })
}

export default hydrateComponentSamples
