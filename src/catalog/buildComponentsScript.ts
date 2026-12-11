import { join } from "node:path"
import { build } from "vite"

const SCRIPT_FILE_NAME = "components.js"

const buildComponentsScript = async (projectRoot: string, outputFolder: string): Promise<void> => {
    await build({
        root: projectRoot,
        configFile: false,
        logLevel: "warn",
        oxc: { jsx: { runtime: "automatic", development: false } },
        define: { "process.env.NODE_ENV": JSON.stringify("production") },
        build: {
            outDir: outputFolder,
            emptyOutDir: false,
            lib: {
                entry: join(projectRoot, "src", "catalog", "catalogComponentsEntry.tsx"),
                formats: ["iife"],
                name: "UkCatalogComponents",
                fileName: () => SCRIPT_FILE_NAME
            }
        }
    })
}

export default buildComponentsScript
