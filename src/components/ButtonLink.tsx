import type { ComponentPropsWithRef, ComponentType, ReactElement, ReactNode } from "react"
import VisuallyHidden from "./VisuallyHidden.tsx"

type ButtonLinkProps = Omit<ComponentPropsWithRef<"a">, "children" | "href"> & {
    href: string
    children: ReactNode
    variant?: "primary" | "secondary" | "ghost"
    size?: "sm" | "md" | "lg"
    external?: boolean
    externalNotice?: string
    linkComponent?: ComponentType<ComponentPropsWithRef<"a">>
}

function ButtonLink({
    href,
    children,
    variant = "primary",
    size = "md",
    external = false,
    externalNotice,
    linkComponent: LinkComponent,
    className,
    ...rest
}: ButtonLinkProps): ReactElement {
    const classes = ["uk-button", `uk-button--${variant}`, `uk-button--${size}`, "uk-button-link", className]
        .filter(Boolean)
        .join(" ")

    if (external) {
        return (
            <a {...rest} href={href} className={classes} target="_blank" rel="noopener noreferrer">
                {children}
                {externalNotice?.trim() && (
                    <>
                        {" "}
                        <VisuallyHidden>{externalNotice}</VisuallyHidden>
                    </>
                )}
            </a>
        )
    }

    const Anchor = LinkComponent ?? "a"

    return (
        <Anchor {...rest} href={href} className={classes}>
            {children}
        </Anchor>
    )
}

export default ButtonLink
