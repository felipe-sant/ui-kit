import type { Preview } from "@storybook/react-vite"
import "#dist/tokens.css"
import "#catalog/catalog.css"

const THEME_ATTRIBUTE = "data-theme"

const preview: Preview = {
    globalTypes: {
        theme: {
            description: "Tema",
            toolbar: {
                title: "Tema",
                icon: "circlehollow",
                dynamicTitle: true,
                items: [
                    { value: "light", title: "Claro" },
                    { value: "dark", title: "Escuro" }
                ]
            }
        }
    },
    initialGlobals: { theme: "light" },
    decorators: [
        (Story, context) => {
            document.documentElement.setAttribute(THEME_ATTRIBUTE, context.globals["theme"])
            return Story()
        }
    ],
    parameters: { layout: "fullscreen" }
}

export default preview
