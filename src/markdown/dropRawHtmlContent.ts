type MdastNode = {
    type: string
    value?: string
    children?: MdastNode[]
}

const CONTENT_DROPPING_TAGS = ["script", "style", "iframe", "object", "embed", "noscript", "template", "textarea", "title", "xmp", "noembed", "noframes"]

const OPENING_TAG = new RegExp(`^<(${CONTENT_DROPPING_TAGS.join("|")})(?=[\\s/>])[^>]*>$`, "i")
const SELF_CLOSING_TAG = /\/>$/

const matchingClosingTag = (tagName: string): RegExp => new RegExp(`^</${tagName}\\s*>$`, "i")

const openedTagName = (node: MdastNode): string | undefined => {
    if (node.type !== "html" || node.value === undefined) {
        return undefined
    }
    const value = node.value.trim()
    const match = OPENING_TAG.exec(value)
    return match?.[1] !== undefined && !SELF_CLOSING_TAG.test(value) ? match[1].toLowerCase() : undefined
}

const isClosingTag = (node: MdastNode, tagName: string): boolean =>
    node.type === "html" && node.value !== undefined && matchingClosingTag(tagName).test(node.value.trim())

const dropContent = (children: MdastNode[]): MdastNode[] => {
    const kept: MdastNode[] = []
    let closingTagName: string | undefined
    children.forEach((child) => {
        if (closingTagName !== undefined) {
            if (isClosingTag(child, closingTagName)) {
                closingTagName = undefined
            }
            return
        }
        const tagName = openedTagName(child)
        if (tagName === undefined) {
            kept.push(child)
            return
        }
        closingTagName = tagName
    })
    return kept
}

const dropInNode = (node: MdastNode): void => {
    if (node.children === undefined) {
        return
    }
    node.children = dropContent(node.children)
    node.children.forEach(dropInNode)
}

const dropRawHtmlContent = (): ((tree: MdastNode) => void) => (tree) => dropInNode(tree)

export default dropRawHtmlContent
