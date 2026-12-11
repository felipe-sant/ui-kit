type HighlightNode = {
    tagName?: string
    properties?: { className?: unknown }
    children?: HighlightNode[]
}

const CLASS_PREFIX = "uk-code-"
const CODE_TAG_NAME = "code"
const SPAN_TAG_NAME = "span"
const SCRIPT_LANGUAGES = ["js", "javascript", "jsx", "mjs", "cjs", "ts", "typescript", "tsx", "mts", "cts"]
const PRIMITIVE_TYPE_NAMES = ["string", "number", "boolean", "bigint", "symbol", "object", "void", "any", "unknown", "never", "undefined", "null", "int", "float", "double", "char", "long", "short", "byte", "bool", "str", "bytes"]

const FIELD_CLASS = `${CLASS_PREFIX}attr`
const TEXT_CLASS = `${CLASS_PREFIX}variable`
const BUILT_IN_CLASS = `${CLASS_PREFIX}built_in`
const TYPE_CLASS = `${CLASS_PREFIX}type`

const classNamesOf = (node: HighlightNode): string[] =>
    Array.isArray(node.properties?.className) ? node.properties.className.filter((name): name is string => typeof name === "string") : []

const textOf = (node: HighlightNode & { value?: string }): string => node.value ?? (node.children ?? []).map(textOf).join("")

const isScriptCode = (node: HighlightNode): boolean =>
    node.tagName === CODE_TAG_NAME && classNamesOf(node).some((name) => name.startsWith("language-") && SCRIPT_LANGUAGES.includes(name.slice("language-".length)))

const replaceClass = (node: HighlightNode, from: string, to: string): void => {
    if (node.properties) {
        node.properties.className = classNamesOf(node).map((name) => (name === from ? to : name))
    }
}

const refineNode = (node: HighlightNode, insideScript: boolean): void => {
    const classNames = classNamesOf(node)
    if (node.tagName === SPAN_TAG_NAME) {
        if (insideScript && classNames.includes(FIELD_CLASS)) {
            replaceClass(node, FIELD_CLASS, TEXT_CLASS)
        }
        if (classNames.includes(BUILT_IN_CLASS) && PRIMITIVE_TYPE_NAMES.includes(textOf(node))) {
            replaceClass(node, BUILT_IN_CLASS, TYPE_CLASS)
        }
    }
    const scriptHere = insideScript || isScriptCode(node)
    node.children?.forEach((child) => refineNode(child, scriptHere))
}

const refineHighlightClasses = () => (tree: HighlightNode): void => refineNode(tree, false)

export default refineHighlightClasses
