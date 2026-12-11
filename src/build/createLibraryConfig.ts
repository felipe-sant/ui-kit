import type { InlineConfig } from "vite"

const EXTERNAL_PACKAGES = ["react", "react-dom", "react/jsx-runtime", "react-dom/client"]
const DEFAULT_FILE_NAME = "index"

type LibraryOptions = {
    fileName?: string
    external?: (string | RegExp)[]
}

const createLibraryConfig = (entry: string, outDir: string, { fileName = DEFAULT_FILE_NAME, external = [] }: LibraryOptions = {}): InlineConfig => ({
    build: {
        outDir,
        emptyOutDir: false,
        lib: {
            entry,
            formats: ["es"],
            fileName
        },
        rollupOptions: {
            external: [...EXTERNAL_PACKAGES, ...external]
        }
    }
})

export default createLibraryConfig
