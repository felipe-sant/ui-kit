import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { build } from "vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import createLibraryConfig from "#src/build/createLibraryConfig.ts"
import emitDeclarations from "#src/build/emitDeclarations.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const DEFAULT_OUTPUT_FOLDER = "dist"
const DECLARATIONS_CONFIG = "tsconfig.build.json"
const LIBRARY_ENTRY = "src/index.ts"
const COMPONENTS_STYLES_SOURCE = "src/styles/components.css"

const outputFolder = resolve(process.argv[2] ?? DEFAULT_OUTPUT_FOLDER)

mkdirSync(outputFolder, { recursive: true })
writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(tokens))
await build({ ...createLibraryConfig(LIBRARY_ENTRY, outputFolder), configFile: false, logLevel: "warn" })
emitDeclarations(DECLARATIONS_CONFIG, outputFolder)
copyFileSync(COMPONENTS_STYLES_SOURCE, join(outputFolder, "components.css"))
