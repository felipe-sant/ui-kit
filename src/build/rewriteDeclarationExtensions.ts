const RELATIVE_TS_SPECIFIER_PATTERN = /(from\s*|import\s*\(\s*)(["'])(\.{1,2}\/[^"']*)\.tsx?\2/g

const rewriteDeclarationExtensions = (declaration: string): string =>
    declaration.replace(RELATIVE_TS_SPECIFIER_PATTERN, "$1$2$3.js$2")

export default rewriteDeclarationExtensions
