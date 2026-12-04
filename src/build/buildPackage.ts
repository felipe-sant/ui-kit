import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import tokens from "#tokens/tokens.json" with { type: "json" }
import buildLibrary from "#src/build/buildLibrary.ts"
import emitDeclarations from "#src/build/emitDeclarations.ts"
import buildFontsCss from "#src/tokens/buildFontsCss.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const PACKAGE_FONTS_PATH = "../fonts"

const buildPackage = async (projectRoot: string, entry: string, outputFolder: string): Promise<void> => {
    mkdirSync(outputFolder, { recursive: true })
    writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(tokens))
    writeFileSync(join(outputFolder, "fonts.css"), buildFontsCss(tokens, PACKAGE_FONTS_PATH))
    await buildLibrary(projectRoot, entry, outputFolder)
    emitDeclarations(join(projectRoot, "tsconfig.build.json"), entry, outputFolder)
    copyFileSync(join(projectRoot, "src", "styles", "components.css"), join(outputFolder, "components.css"))
    copyFileSync(join(projectRoot, "src", "styles", "base.css"), join(outputFolder, "base.css"))
}

export default buildPackage
