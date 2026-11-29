const CLASS_PREFIX = "uk-"
const COMMENT_PATTERN = /\/\*[\s\S]*?\*\//g
const ATTRIBUTE_PATTERN = /\[[^\]]*\]/g
const CLASS_ATTRIBUTE_PATTERN = /\[\s*class\s*[~|^$*]?=\s*(?:"([^"]*)"|'([^']*)'|([^\s\]]+))[^\]]*\]/g
const CLASS_PATTERN = /\.(-?[_a-zA-Z][\w-]*)/g

const collectSelectorPreludes = (css: string): string[] => {
    const preludes: string[] = []
    let current = ""

    for (const character of css) {
        if (character === "{") {
            preludes.push(current)
            current = ""
        } else if (character === "}" || character === ";") {
            current = ""
        } else {
            current += character
        }
    }

    return preludes
}

const extractClassNames = (prelude: string): string[] => {
    const attributeValues = [...prelude.matchAll(CLASS_ATTRIBUTE_PATTERN)].map(
        (match) => (match[1] ?? match[2] ?? match[3] ?? "").trim()
    )
    const selectorClasses = [...prelude.replace(ATTRIBUTE_PATTERN, "").matchAll(CLASS_PATTERN)].map(
        (match) => match[1] ?? ""
    )

    return [...selectorClasses, ...attributeValues]
}

const findUnprefixedClasses = (css: string): string[] => {
    const classes = collectSelectorPreludes(css.replace(COMMENT_PATTERN, ""))
        .map((prelude) => prelude.trim())
        .filter((prelude) => !prelude.startsWith("@"))
        .flatMap(extractClassNames)
        .filter((className) => className !== "" && !className.startsWith(CLASS_PREFIX))

    return [...new Set(classes)]
}

export default findUnprefixedClasses
