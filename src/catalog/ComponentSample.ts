import type { ReactElement } from "react"

interface ComponentSample {
    name: string
    title: string
    legend: string
    render: () => ReactElement
    forceClipboardFailure?: boolean
}

export type { ComponentSample as default }
