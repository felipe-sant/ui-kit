import type { UrlTransform } from "react-markdown"

const ALLOWED_LINK_PROTOCOLS = ["http", "https", "mailto"]
const ALLOWED_IMAGE_PROTOCOLS = ["http", "https"]
const IMAGE_TAG_NAME = "img"
const STRIPPED_BY_BROWSERS = /[\t\n\r]/g
const LEADING_BLANKS = /^[\u0000- ]+/
const SAME_PROTOCOL_ADDRESS = /^[/\\]{2}|^\\/
const ENCODED_SLASH = /%2f/gi
const ENCODED_BACKSLASH = /%5c/gi
const PROTOCOL_DELIMITERS = ["/", "?", "#"]

const hasProtocol = (address: string): boolean => {
    const colon = address.indexOf(":")
    if (colon === -1) {
        return false
    }
    return PROTOCOL_DELIMITERS.every((delimiter) => {
        const position = address.indexOf(delimiter)
        return position === -1 || colon < position
    })
}

const transformMarkdownUrl: UrlTransform = (address, _attribute, element) => {
    const normalized = address.replace(STRIPPED_BY_BROWSERS, "").replace(LEADING_BLANKS, "")
    const decodedSlashes = normalized.replace(ENCODED_SLASH, "/").replace(ENCODED_BACKSLASH, "\\")
    if (normalized === "" || SAME_PROTOCOL_ADDRESS.test(decodedSlashes)) {
        return undefined
    }
    if (!hasProtocol(normalized)) {
        return address
    }
    const allowedProtocols = element.tagName === IMAGE_TAG_NAME ? ALLOWED_IMAGE_PROTOCOLS : ALLOWED_LINK_PROTOCOLS
    const protocol = normalized.slice(0, normalized.indexOf(":")).toLowerCase()
    return allowedProtocols.includes(protocol) ? address : undefined
}

export default transformMarkdownUrl
