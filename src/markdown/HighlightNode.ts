export type HighlightNode = {
    tagName?: string
    properties?: { className?: unknown }
    children?: HighlightNode[]
}

export type HighlightTreeTransformer = (tree: HighlightNode) => void
