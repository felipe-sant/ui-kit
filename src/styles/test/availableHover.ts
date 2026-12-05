const availableOnly = [":not(:disabled)", ':not([aria-disabled="true"])']

const hoverParts = (selector: string, hover: string): string[] =>
    selector.split(/\s*[>+~]\s*|\s+/).filter((part) => part.includes(hover))

export const hasExclusionsOnHover = (selector: string, hover: string): boolean => {
    const expected = hover + availableOnly.join("")
    const parts = hoverParts(selector, hover)

    return parts.length > 0 && parts.every((part) => part === expected)
}
