import type { InlineConfig } from "vite"

const EXTERNAL_PACKAGES = ["react", "react-dom", "react/jsx-runtime", "react-dom/client"]

const createLibraryConfig = (entry: string, outDir: string): InlineConfig => ({
    build: {
        outDir,
        emptyOutDir: false,
        lib: {
            entry,
            formats: ["es"],
            fileName: "index"
        },
        rollupOptions: {
            external: EXTERNAL_PACKAGES
        }
    }
})

export default createLibraryConfig
