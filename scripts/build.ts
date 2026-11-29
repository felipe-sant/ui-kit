import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import tokens from "#tokens/tokens.json" with { type: "json" }
import buildLibrary from "#src/build/buildLibrary.ts"
import emitDeclarations from "#src/build/emitDeclarations.ts"
import resolveOutputFolder from "#src/build/resolveOutputFolder.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const projectRoot = dirname(import.meta.dirname)
const declarationsConfig = join(projectRoot, "tsconfig.build.json")
const libraryEntry = join(projectRoot, "src", "index.ts")
const componentsStylesSource = join(projectRoot, "src", "styles", "components.css")
const outputFolder = resolveOutputFolder(projectRoot, process.argv[2])

mkdirSync(outputFolder, { recursive: true })
writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(tokens))
await buildLibrary(projectRoot, libraryEntry, outputFolder)
emitDeclarations(declarationsConfig, outputFolder)
copyFileSync(componentsStylesSource, join(outputFolder, "components.css"))
