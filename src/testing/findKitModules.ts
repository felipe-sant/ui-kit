import { readdirSync } from "node:fs"
import { join } from "node:path"

const TEST_FOLDER_NAME = "test"
const MODULE_PATTERN = /\.tsx?$/
const EXCLUDED_PATTERN = /(\.test\.tsx?|\.d\.ts)$/

const collectModules = (folder: string, ignoredFolders: string[], isRoot: boolean): string[] =>
    readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
        const path = join(folder, entry.name)
        if (entry.isDirectory()) {
            const skipped = entry.name === TEST_FOLDER_NAME || (isRoot && ignoredFolders.includes(entry.name))
            return skipped ? [] : collectModules(path, ignoredFolders, false)
        }
        return MODULE_PATTERN.test(entry.name) && !EXCLUDED_PATTERN.test(entry.name) ? [path] : []
    })

const findKitModules = (sourceFolder: string, ignoredFolders: string[]): string[] =>
    [...new Set(collectModules(sourceFolder, ignoredFolders, true))].sort()

export default findKitModules
