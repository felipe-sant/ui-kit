import { build } from "vite"
import createLibraryConfig from "#src/build/createLibraryConfig.ts"

type LibraryOptions = Parameters<typeof createLibraryConfig>[2]

const buildLibrary = async (projectRoot: string, entry: string, outputFolder: string, options?: LibraryOptions): Promise<void> => {
    const executionFolder = process.cwd()
    process.chdir(projectRoot)
    try {
        await build({ ...createLibraryConfig(entry, outputFolder, options), root: projectRoot, configFile: false, logLevel: "warn" })
    } finally {
        process.chdir(executionFolder)
    }
}

export default buildLibrary
