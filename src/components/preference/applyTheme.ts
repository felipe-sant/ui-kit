import type ThemeValue from "./ThemeValue.ts"

const THEME_ATTRIBUTE = "data-theme"

const applyTheme = (root: Element, value: ThemeValue): void => {
    if (value === "system") {
        root.removeAttribute(THEME_ATTRIBUTE)
        return
    }
    if (root.getAttribute(THEME_ATTRIBUTE) === value) {
        return
    }
    root.setAttribute(THEME_ATTRIBUTE, value)
}

export default applyTheme
