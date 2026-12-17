import type ThemeSwitcherOptions from "./ThemeSwitcherOptions.ts"

const initThemeSwitcher = (doc: Document, options: ThemeSwitcherOptions): void => {
    const { storageKey, choices, automaticChoice } = options
    const root = doc.documentElement

    const readSavedChoice = (): string => {
        try {
            const saved = doc.defaultView?.localStorage.getItem(storageKey) ?? null
            return saved !== null && choices.includes(saved) ? saved : automaticChoice
        } catch {
            return automaticChoice
        }
    }

    const choice = readSavedChoice()
    if (choice === automaticChoice) {
        root.removeAttribute("data-theme")
    } else {
        root.setAttribute("data-theme", choice)
    }
}

export default initThemeSwitcher
