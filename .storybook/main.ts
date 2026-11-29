import type { StorybookConfig } from "@storybook/react-vite"

const config: StorybookConfig = {
    stories: ["../src/**/*.stories.tsx"],
    staticDirs: [{ from: "../fonts", to: "/fonts" }],
    framework: "@storybook/react-vite",
    core: { disableTelemetry: true }
}

export default config
