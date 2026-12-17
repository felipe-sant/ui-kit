import { useMemo } from "react"
import type { ReactElement } from "react"
import ReactMarkdown from "react-markdown"
import type { Components } from "react-markdown"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypeHighlight from "rehype-highlight"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import disableFootnotes from "./disableFootnotes.ts"
import dropRawHtmlContent from "./dropRawHtmlContent.ts"
import hasNoLink from "./hasNoLink.ts"
import prefixHighlightClasses from "./prefixHighlightClasses.ts"
import refineHighlightClasses from "./refineHighlightClasses.ts"
import transformMarkdownUrl from "./transformMarkdownUrl.ts"

type MarkdownProps = {
    content: string
    tableLabel?: string
    codeLabel?: string
}

type ScrollableLabelAttributes = { role: "region"; "aria-label": string } | Record<string, never>

const CODE_CLASS_PREFIX = "uk-code-"

const REMARK_PLUGINS = [remarkGfm, disableFootnotes, dropRawHtmlContent]

const REHYPE_PLUGINS: NonNullable<Parameters<typeof ReactMarkdown>[0]["rehypePlugins"]> = [
    rehypeSlug,
    [rehypeAutolinkHeadings, { behavior: "wrap", test: hasNoLink }],
    [rehypeHighlight, { prefix: CODE_CLASS_PREFIX }],
    [prefixHighlightClasses, { prefix: CODE_CLASS_PREFIX }],
    refineHighlightClasses
]

const labelAttributes = (label: string | undefined): ScrollableLabelAttributes => (label === undefined ? {} : { role: "region", "aria-label": label })

const createComponents = (tableLabel: string | undefined, codeLabel: string | undefined): Components => ({
    a: ({ node, children, ...attributes }) => (attributes.href === undefined ? <>{children}</> : <a {...attributes}>{children}</a>),
    img: ({ node, ...attributes }) => (attributes.src === undefined ? null : <img {...attributes} />),
    table: ({ node, ...attributes }) => (
        <div className="uk-markdown__table" tabIndex={0} {...labelAttributes(tableLabel)}>
            <table {...attributes} />
        </div>
    ),
    pre: ({ node, ...attributes }) => <pre tabIndex={0} {...labelAttributes(codeLabel)} {...attributes} />
})

function Markdown({ content, tableLabel, codeLabel }: MarkdownProps): ReactElement {
    const components = useMemo(() => createComponents(tableLabel, codeLabel), [tableLabel, codeLabel])

    return (
        <div className="uk-markdown">
            <ReactMarkdown
                remarkPlugins={REMARK_PLUGINS}
                rehypePlugins={REHYPE_PLUGINS}
                components={components}
                skipHtml
                urlTransform={transformMarkdownUrl}
            >
                {content}
            </ReactMarkdown>
        </div>
    )
}

export default Markdown
