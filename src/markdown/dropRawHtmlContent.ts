type MdastNode = {
    type: string
    value?: string
    alt?: string | null
    children?: MdastNode[]
}

const CONTENT_DROPPING_TAGS = ["script", "style", "iframe", "object", "embed", "noscript", "template", "textarea", "title", "xmp", "noembed", "noframes"]

const TAG_BODY = `(?:[^>"']|"[^"]*"|'[^']*')*`
const OPENING_TAG = new RegExp(`^<(${CONTENT_DROPPING_TAGS.join("|")})(?=[\\s/>])${TAG_BODY}>$`, "i")
const ANY_TAG = new RegExp(`<\\/?[a-zA-Z]${TAG_BODY}>|<!--[\\s\\S]*?(?:-->|$)`, "g")
const ANGLE_BRACKETS = /[<>]/g
const MAX_TAG_SCAN_LENGTH = 2000
const WHITESPACE = /\s+/g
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

const splitIntoTagsAndText = (text: string): MdastNode[] => {
    const parts: MdastNode[] = []
    let position = 0
    for (const match of text.matchAll(ANY_TAG)) {
        parts.push({ type: "text", value: text.slice(position, match.index) })
        parts.push({ type: "html", value: match[0] })
        position = match.index + match[0].length
    }
    parts.push({ type: "text", value: text.slice(position) })
    return parts
}

const withoutTags = (alternative: string): string =>
    alternative.length > MAX_TAG_SCAN_LENGTH
        ? alternative.replace(ANGLE_BRACKETS, "")
        : dropContent(splitIntoTagsAndText(alternative))
              .filter((part) => part.type === "text")
              .map((part) => part.value)
              .join("")

const plainAlternativeText = (alternative: string): string => withoutTags(alternative).replace(WHITESPACE, " ").trim()

const IMAGE_TYPES = ["image", "imageReference"]

const dropInNode = (node: MdastNode): void => {
    if (IMAGE_TYPES.includes(node.type) && typeof node.alt === "string") {
        node.alt = plainAlternativeText(node.alt)
    }
    if (node.children === undefined) {
        return
    }
    node.children = dropContent(node.children)
    node.children.forEach(dropInNode)
}

const dropRawHtmlContent = (): ((tree: MdastNode) => void) => (tree) => dropInNode(tree)

export default dropRawHtmlContent
