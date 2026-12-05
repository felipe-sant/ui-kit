import type { ReactElement } from "react"
import ReactMarkdown from "react-markdown"
import type { Components } from "react-markdown"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import rehypeHighlight from "rehype-highlight"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import transformMarkdownUrl from "./transformMarkdownUrl.ts"

type MarkdownProps = {
    content: string
}

const CODE_CLASS_PREFIX = "uk-code-"

const REMARK_PLUGINS = [remarkGfm]

const REHYPE_PLUGINS: NonNullable<Parameters<typeof ReactMarkdown>[0]["rehypePlugins"]> = [
    rehypeSlug,
    [rehypeAutolinkHeadings, { behavior: "wrap" }],
    [rehypeHighlight, { prefix: CODE_CLASS_PREFIX }]
]

const COMPONENTS: Components = {
    a: ({ node, children, ...attributes }) => (attributes.href === undefined ? <>{children}</> : <a {...attributes}>{children}</a>),
    img: ({ node, ...attributes }) => (attributes.src === undefined ? null : <img {...attributes} />)
}

function Markdown({ content }: MarkdownProps): ReactElement {
    return (
        <div className="uk-markdown">
            <ReactMarkdown
                remarkPlugins={REMARK_PLUGINS}
                rehypePlugins={REHYPE_PLUGINS}
                components={COMPONENTS}
                skipHtml
                urlTransform={transformMarkdownUrl}
            >
                {content}
            </ReactMarkdown>
        </div>
    )
}

export default Markdown
