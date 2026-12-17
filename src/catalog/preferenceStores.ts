import type MotionValue from "../components/preference/MotionValue.ts"
import type ThemeValue from "../components/preference/ThemeValue.ts"
import THEME_OPTIONS, { AUTOMATIC_THEME } from "./catalogThemeOptions.ts"
import createPreferenceStore from "./createPreferenceStore.ts"

const themeByStoredChoice: Record<string, ThemeValue> = {
    light: "light",
    dark: "dark",
    [AUTOMATIC_THEME]: "system"
}

const storedChoiceByTheme: Record<ThemeValue, string> = {
    light: "light",
    dark: "dark",
    system: AUTOMATIC_THEME
}

const catalogThemeStore = createPreferenceStore<ThemeValue>("system", {
    load: () => {
        try {
            return themeByStoredChoice[window.localStorage.getItem(THEME_OPTIONS.storageKey) ?? ""]
        } catch {
            return undefined
        }
    },
    save: (value) => {
        try {
            window.localStorage.setItem(THEME_OPTIONS.storageKey, storedChoiceByTheme[value])
        } catch {
            return
        }
    }
})

const catalogMotionStore = createPreferenceStore<MotionValue>("system")

export { catalogMotionStore, catalogThemeStore }
