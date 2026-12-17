import { join } from "node:path"
import type PackageEntry from "#src/build/types/PackageEntry.ts"

const MARKDOWN_LIBRARIES = ["react-markdown", "remark-gfm", "rehype-slug", "rehype-autolink-headings", "rehype-highlight"]

const createMarkdownEntry = (projectRoot: string): PackageEntry => ({
    source: join(projectRoot, "src", "markdown.ts"),
    fileName: "markdown",
    external: [new RegExp(`^(${MARKDOWN_LIBRARIES.join("|")})(/.*)?$`)],
    stylesheet: "markdown.css"
})

export default createMarkdownEntry
