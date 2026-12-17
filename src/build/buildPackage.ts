import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import tokens from "#tokens/tokens.json" with { type: "json" }
import buildLibrary from "#src/build/buildLibrary.ts"
import emitDeclarations from "#src/build/emitDeclarations.ts"
import type PackageEntry from "#src/build/types/PackageEntry.ts"
import buildFontsCss from "#src/tokens/buildFontsCss.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const PACKAGE_FONTS_PATH = "../fonts"

const buildPackage = async (projectRoot: string, entry: string, outputFolder: string, extraEntries: PackageEntry[] = []): Promise<void> => {
    mkdirSync(outputFolder, { recursive: true })
    writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(tokens))
    writeFileSync(join(outputFolder, "fonts.css"), buildFontsCss(tokens, PACKAGE_FONTS_PATH))
    await buildLibrary(projectRoot, entry, outputFolder)
    for (const extraEntry of extraEntries) {
        await buildLibrary(projectRoot, extraEntry.source, outputFolder, { fileName: extraEntry.fileName, external: extraEntry.external })
    }
    emitDeclarations(join(projectRoot, "tsconfig.build.json"), [entry, ...extraEntries.map((extraEntry) => extraEntry.source)], outputFolder)
    copyFileSync(join(projectRoot, "src", "styles", "components.css"), join(outputFolder, "components.css"))
    copyFileSync(join(projectRoot, "src", "styles", "base.css"), join(outputFolder, "base.css"))
    for (const extraEntry of extraEntries) {
        copyFileSync(join(projectRoot, "src", "styles", extraEntry.stylesheet), join(outputFolder, extraEntry.stylesheet))
    }
}

export default buildPackage
