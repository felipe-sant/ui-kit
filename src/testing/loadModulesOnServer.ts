import { runnerImport } from "vite"
import type ModuleLoadFailure from "./ModuleLoadFailure.ts"

const loadModule = async (path: string): Promise<ModuleLoadFailure | null> => {
    try {
        await runnerImport(path)
        return null
    } catch (error) {
        return { path, message: error instanceof Error ? error.message : String(error) }
    }
}

const loadModulesOnServer = async (paths: string[]): Promise<ModuleLoadFailure[]> => {
    const results = await Promise.all(paths.map(loadModule))
    return results.filter((result) => result !== null)
}

export default loadModulesOnServer
