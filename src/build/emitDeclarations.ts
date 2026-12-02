import { execFileSync } from "node:child_process"
import { randomUUID } from "node:crypto"
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { basename, dirname, join } from "node:path"
import rewriteDeclarationExtensions from "#src/build/rewriteDeclarationExtensions.ts"
import rewriteInternalAliases from "#src/build/rewriteInternalAliases.ts"

const packageRoot = dirname(dirname(import.meta.dirname))

const listDeclarationFiles = (outputFolder: string): string[] =>
    existsSync(outputFolder) ? readdirSync(outputFolder, { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".d.ts")) : []

const removeStaleDeclarations = (outputFolder: string): void => {
    for (const file of listDeclarationFiles(outputFolder)) {
        rmSync(join(outputFolder, file), { force: true })
    }
}

const rewriteEmittedDeclarations = (outputFolder: string): void => {
    for (const file of listDeclarationFiles(outputFolder)) {
        const path = join(outputFolder, file)
        const declaration = rewriteInternalAliases(readFileSync(path, "utf8"), file.split("\\").join("/"))
        writeFileSync(path, rewriteDeclarationExtensions(declaration))
    }
}

const emitDeclarations = (tsconfigPath: string, entry: string, outputFolder: string): void => {
    removeStaleDeclarations(outputFolder)
    const typescriptBinary = join(packageRoot, "node_modules", ".bin", "tsc")
    const entryConfigPath = join(dirname(tsconfigPath), `tsconfig.entry.${randomUUID()}.json`)
    writeFileSync(entryConfigPath, JSON.stringify({ extends: `./${basename(tsconfigPath)}`, files: [entry] }))
    try {
        execFileSync(typescriptBinary, ["-p", entryConfigPath, "--outDir", outputFolder], { stdio: "inherit" })
    } finally {
        rmSync(entryConfigPath, { force: true })
    }
    rewriteEmittedDeclarations(outputFolder)
}

export default emitDeclarations
