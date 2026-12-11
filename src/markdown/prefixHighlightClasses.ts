import type { HighlightNode, HighlightTreeTransformer } from "./HighlightNode.ts"

const SPAN_TAG_NAME = "span"

const prefixClassNames = (classNames: unknown[], prefix: string): unknown[] =>
    classNames.some((name) => typeof name === "string" && name.startsWith(prefix))
        ? classNames.map((name) => (typeof name === "string" && !name.startsWith(prefix) ? `${prefix}${name}` : name))
        : classNames

const prefixNode = (node: HighlightNode, prefix: string): void => {
    const classNames = node.properties?.className
    if (node.tagName === SPAN_TAG_NAME && node.properties && Array.isArray(classNames)) {
        node.properties.className = prefixClassNames(classNames, prefix)
    }
    node.children?.forEach((child) => prefixNode(child, prefix))
}

const prefixHighlightClasses = (options: { prefix: string }): HighlightTreeTransformer => (tree) => prefixNode(tree, options.prefix)

export default prefixHighlightClasses
