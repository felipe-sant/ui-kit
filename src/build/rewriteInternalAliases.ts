import { dirname, posix } from "node:path"

const INTERNAL_TS_SPECIFIER_PATTERN = /(from\s*|import\s*\(\s*)(["'])#src\/([^"']*)\.tsx?\2/g

const rewriteInternalAliases = (declaration: string, declarationFile: string): string =>
    declaration.replace(INTERNAL_TS_SPECIFIER_PATTERN, (_match, prefix: string, quote: string, target: string) => {
        const relativePath = posix.relative(dirname(declarationFile), `${target}.js`)
        const specifier = relativePath.startsWith(".") ? relativePath : `./${relativePath}`
        return `${prefix}${quote}${specifier}${quote}`
    })

export default rewriteInternalAliases
