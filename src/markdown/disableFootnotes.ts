type MdastNode = {
    type: string
    value?: string
    label?: string | null
    identifier?: string
    children?: MdastNode[]
}

const REFERENCE_TYPE = "footnoteReference"
const DEFINITION_TYPE = "footnoteDefinition"
const PARAGRAPH_TYPE = "paragraph"

const labelOf = (node: MdastNode): string => node.label ?? node.identifier ?? ""

const marker = (node: MdastNode): MdastNode => ({ type: "text", value: `[^${labelOf(node)}]` })

const definitionAsParagraph = (definition: MdastNode): MdastNode[] => {
    const [first, ...rest] = definition.children ?? []
    const prefix: MdastNode = { type: "text", value: `${marker(definition).value}: ` }
    if (first?.type === PARAGRAPH_TYPE) {
        return [{ type: PARAGRAPH_TYPE, children: [prefix, ...(first.children ?? [])] }, ...rest]
    }
    return [{ type: PARAGRAPH_TYPE, children: [prefix] }, ...(first ? [first] : []), ...rest]
}

const convertChildren = (children: MdastNode[]): MdastNode[] =>
    children.flatMap((child) => {
        if (child.type === REFERENCE_TYPE) {
            return [marker(child)]
        }
        if (child.type === DEFINITION_TYPE) {
            return definitionAsParagraph(child)
        }
        return [child]
    })

const convertNode = (node: MdastNode): void => {
    if (node.children === undefined) {
        return
    }
    node.children = convertChildren(node.children)
    node.children.forEach(convertNode)
}

const disableFootnotes = (): ((tree: MdastNode) => void) => (tree) => convertNode(tree)

export default disableFootnotes
