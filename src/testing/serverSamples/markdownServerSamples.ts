import type * as MarkdownEntry from "../../markdown.ts"
import type ServerSample from "../ServerSample.ts"

const MARKDOWN_CONTENT = [
    "# Título",
    "",
    "Texto com **destaque** e um [link](https://exemplo.com).",
    "",
    "| Nome | Valor |",
    "| --- | --- |",
    "| um | 1 |",
    "",
    "```ts",
    "const total: number = 1",
    "```"
].join("\n")

const markdownServerSamples = {
    Markdown: { props: { content: MARKDOWN_CONTENT } }
} satisfies Record<keyof typeof MarkdownEntry, ServerSample>

export default markdownServerSamples
