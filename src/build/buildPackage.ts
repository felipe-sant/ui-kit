import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import tokens from "#tokens/tokens.json" with { type: "json" }
import buildLibrary from "#src/build/buildLibrary.ts"
import emitDeclarations from "#src/build/emitDeclarations.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const buildPackage = async (projectRoot: string, entry: string, outputFolder: string): Promise<void> => {
    mkdirSync(outputFolder, { recursive: true })
    writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(tokens))
    await buildLibrary(projectRoot, entry, outputFolder)
    emitDeclarations(join(projectRoot, "tsconfig.build.json"), entry, outputFolder)
    copyFileSync(join(projectRoot, "src", "styles", "components.css"), join(outputFolder, "components.css"))
}

export default buildPackage
