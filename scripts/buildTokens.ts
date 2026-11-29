import { mkdirSync, writeFileSync } from "node:fs"
import { dirname } from "node:path"
import tokens from "#tokens/tokens.json" with { type: "json" }
import buildTokensCss from "#src/tokens/buildTokensCss.ts"

const DEFAULT_OUTPUT_PATH = "dist/tokens.css"

const outputPath = process.argv[2] ?? DEFAULT_OUTPUT_PATH

mkdirSync(dirname(outputPath), { recursive: true })
writeFileSync(outputPath, buildTokensCss(tokens))
