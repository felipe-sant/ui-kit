import { dirname, join } from "node:path"
import buildPackage from "#src/build/buildPackage.ts"
import createMarkdownEntry from "#src/build/createMarkdownEntry.ts"
import resolveOutputFolder from "#src/build/resolveOutputFolder.ts"

const projectRoot = dirname(import.meta.dirname)

await buildPackage(projectRoot, join(projectRoot, "src", "index.ts"), resolveOutputFolder(projectRoot, process.argv[2]), [createMarkdownEntry(projectRoot)])
