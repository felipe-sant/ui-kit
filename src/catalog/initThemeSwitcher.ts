import type ThemeSwitcherOptions from "./ThemeSwitcherOptions.ts"

const initThemeSwitcher = (doc: Document, options: ThemeSwitcherOptions): void => {
    const { storageKey, choices, automaticChoice } = options
    const root = doc.documentElement
    const buttons = doc.querySelectorAll<HTMLButtonElement>("[data-theme-choice]")

    const readSavedChoice = (): string => {
        try {
            const saved = doc.defaultView?.localStorage.getItem(storageKey) ?? null
            return saved !== null && choices.includes(saved) ? saved : automaticChoice
        } catch {
            return automaticChoice
        }
    }

    const saveChoice = (choice: string): void => {
        try {
            doc.defaultView?.localStorage.setItem(storageKey, choice)
        } catch {
            return
        }
    }

    const applyChoice = (choice: string): void => {
        if (choice === automaticChoice) {
            root.removeAttribute("data-theme")
        } else {
            root.setAttribute("data-theme", choice)
        }
        buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset["themeChoice"] === choice)))
    }

    buttons.forEach((button) => {
        if (button.dataset["themeBound"] === "true") {
            return
        }
        button.dataset["themeBound"] = "true"
        button.addEventListener("click", () => {
            const choice = button.dataset["themeChoice"] ?? automaticChoice
            saveChoice(choice)
            applyChoice(choice)
        })
    })

    applyChoice(readSavedChoice())
}

export default initThemeSwitcher
