import type TextStyle from "./TextStyle.ts"

interface TextStyleGroup {
    name: string
    family: string
    styles: TextStyle[]
}

export type { TextStyleGroup as default }
