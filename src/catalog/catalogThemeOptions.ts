import type ThemeSwitcherOptions from "./ThemeSwitcherOptions.ts"

const AUTOMATIC_THEME = "auto"

const THEME_CHOICES = ["light", "dark", AUTOMATIC_THEME]

const THEME_OPTIONS: ThemeSwitcherOptions = {
    storageKey: "ui-kit-catalog-theme",
    choices: THEME_CHOICES,
    automaticChoice: AUTOMATIC_THEME
}

export { AUTOMATIC_THEME }
export default THEME_OPTIONS
