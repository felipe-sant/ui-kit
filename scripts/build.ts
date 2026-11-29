import { execFileSync } from "node:child_process"
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join, resolve } from "node:path"
import { build } from "vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import createLibraryConfig from "#src/build/createLibraryConfig.ts"
import rewriteDeclarationExtensions from "#src/build/rewriteDeclarationExtensions.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const DEFAULT_OUTPUT_FOLDER = "dist"
const LIBRARY_ENTRY = "src/index.ts"
const COMPONENTS_STYLES_SOURCE = "src/styles/components.css"

const outputFolder = resolve(process.argv[2] ?? DEFAULT_OUTPUT_FOLDER)

const emitDeclarations = (): void => {
    const typescriptBinary = join("node_modules", ".bin", "tsc")
    execFileSync(typescriptBinary, ["-p", "tsconfig.build.json", "--outDir", outputFolder], { stdio: "inherit" })
}

const rewriteEmittedDeclarations = (): void => {
    for (const file of readdirSync(outputFolder).filter((name) => name.endsWith(".d.ts"))) {
        const path = join(outputFolder, file)
        writeFileSync(path, rewriteDeclarationExtensions(readFileSync(path, "utf8")))
    }
}

mkdirSync(outputFolder, { recursive: true })
writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(tokens))
await build({ ...createLibraryConfig(LIBRARY_ENTRY, outputFolder), configFile: false, logLevel: "warn" })
emitDeclarations()
rewriteEmittedDeclarations()
copyFileSync(COMPONENTS_STYLES_SOURCE, join(outputFolder, "components.css"))
