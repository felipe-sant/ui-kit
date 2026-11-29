import { build } from "vite"
import createLibraryConfig from "#src/build/createLibraryConfig.ts"

const buildLibrary = async (projectRoot: string, entry: string, outputFolder: string): Promise<void> => {
    const executionFolder = process.cwd()
    process.chdir(projectRoot)
    try {
        await build({ ...createLibraryConfig(entry, outputFolder), root: projectRoot, configFile: false, logLevel: "warn" })
    } finally {
        process.chdir(executionFolder)
    }
}

export default buildLibrary
