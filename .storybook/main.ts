import type { StorybookConfig } from "@storybook/react-vite"
import { mergeConfig } from "vite"

const REACT_DEPENDENCIES = ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "react-dom/client"]

const config: StorybookConfig = {
    stories: ["../src/**/*.stories.tsx"],
    staticDirs: [{ from: "../fonts", to: "/fonts" }],
    framework: "@storybook/react-vite",
    core: { disableTelemetry: true },
    viteFinal: (viteConfig) => mergeConfig(viteConfig, { optimizeDeps: { include: REACT_DEPENDENCIES } })
}

export default config
