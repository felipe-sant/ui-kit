import { renderToString } from "react-dom/server"
import type ComponentSample from "./ComponentSample.ts"
import type RenderedComponentSample from "./RenderedComponentSample.ts"

const renderComponentSamples = (samples: ComponentSample[]): RenderedComponentSample[] =>
    samples.map(({ name, title, legend, render }) => ({ name, title, legend, markup: renderToString(render()) }))

export default renderComponentSamples
