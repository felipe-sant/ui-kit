import { execFileSync } from "node:child_process"
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import rewriteDeclarationExtensions from "#src/build/rewriteDeclarationExtensions.ts"

const packageRoot = dirname(dirname(import.meta.dirname))

const rewriteEmittedDeclarations = (outputFolder: string): void => {
    for (const file of readdirSync(outputFolder, { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".d.ts"))) {
        const path = join(outputFolder, file)
        writeFileSync(path, rewriteDeclarationExtensions(readFileSync(path, "utf8")))
    }
}

const emitDeclarations = (tsconfigPath: string, outputFolder: string): void => {
    const typescriptBinary = join(packageRoot, "node_modules", ".bin", "tsc")
    execFileSync(typescriptBinary, ["-p", tsconfigPath, "--outDir", outputFolder], { stdio: "inherit" })
    rewriteEmittedDeclarations(outputFolder)
}

export default emitDeclarations
