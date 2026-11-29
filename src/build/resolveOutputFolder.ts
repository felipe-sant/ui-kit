import { join, resolve } from "node:path"

const DEFAULT_OUTPUT_FOLDER = "dist"

const resolveOutputFolder = (projectRoot: string, requestedFolder: string | undefined): string =>
    requestedFolder === undefined ? join(projectRoot, DEFAULT_OUTPUT_FOLDER) : resolve(requestedFolder)

export default resolveOutputFolder
