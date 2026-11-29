import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { build } from "vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import createLibraryConfig from "#src/build/createLibraryConfig.ts"
import emitDeclarations from "#src/build/emitDeclarations.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const DEFAULT_OUTPUT_FOLDER = "dist"

const projectRoot = dirname(import.meta.dirname)
const declarationsConfig = join(projectRoot, "tsconfig.build.json")
const libraryEntry = join(projectRoot, "src", "index.ts")
const componentsStylesSource = join(projectRoot, "src", "styles", "components.css")
const outputFolder = resolve(process.argv[2] ?? DEFAULT_OUTPUT_FOLDER)

mkdirSync(outputFolder, { recursive: true })
writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(tokens))
await build({ ...createLibraryConfig(libraryEntry, outputFolder), root: projectRoot, configFile: false, logLevel: "warn" })
emitDeclarations(declarationsConfig, outputFolder)
copyFileSync(componentsStylesSource, join(outputFolder, "components.css"))
