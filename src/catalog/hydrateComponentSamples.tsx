import { hydrateRoot } from "react-dom/client"
import type ComponentSample from "./ComponentSample.ts"

const hydrateComponentSamples = (root: Document, samples: ComponentSample[]): void => {
    root.querySelectorAll("[data-component-sample]").forEach((container) => {
        const sample = samples.find(({ name }) => name === container.getAttribute("data-component-sample"))
        if (sample) {
            hydrateRoot(container, sample.render())
        }
    })
}

export default hydrateComponentSamples
