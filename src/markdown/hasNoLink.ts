type HastNode = {
    type: string
    tagName?: string
    children?: HastNode[]
}

const LINK_TAG_NAME = "a"

const containsLink = (node: HastNode): boolean =>
    node.tagName === LINK_TAG_NAME || (node.children ?? []).some(containsLink)

const hasNoLink = (heading: HastNode): boolean => !(heading.children ?? []).some(containsLink)

export default hasNoLink
