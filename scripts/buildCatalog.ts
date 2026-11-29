import { cpSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import tokens from "#tokens/tokens.json" with { type: "json" }
import buildCatalogHtml from "#src/catalog/buildCatalogHtml.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"
import type DesignTokens from "#src/tokens/types/DesignTokens.ts"

const DEFAULT_OUTPUT_FOLDER = "dist/catalog"

const projectRoot = dirname(import.meta.dirname)
const outputFolder = process.argv[2] ?? DEFAULT_OUTPUT_FOLDER
const designTokens: DesignTokens = tokens

mkdirSync(outputFolder, { recursive: true })
writeFileSync(join(outputFolder, "index.html"), buildCatalogHtml(designTokens))
writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(designTokens))
cpSync(join(projectRoot, "src", "catalog", "catalog.css"), join(outputFolder, "catalog.css"))
cpSync(join(projectRoot, "fonts"), join(outputFolder, "fonts"), { recursive: true })
