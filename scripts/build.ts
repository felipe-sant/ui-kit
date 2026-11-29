import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { build } from "vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import createLibraryConfig from "#src/build/createLibraryConfig.ts"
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
await build({ ...createLibraryConfig(libraryEntry, outputFolder), root: projectRoot, configFile: false, logLevel: "warn" })
emitDeclarations(declarationsConfig, outputFolder)
copyFileSync(componentsStylesSource, join(outputFolder, "components.css"))
