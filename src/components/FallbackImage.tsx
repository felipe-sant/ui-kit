import { useState } from "react"
import type { ComponentPropsWithRef, ReactElement } from "react"

type FallbackImageProps = Omit<ComponentPropsWithRef<"img">, "alt" | "onError"> & {
    alt: string
    decorative?: boolean
    placeholderClassName?: string
}

function FallbackImage({
    alt,
    decorative = false,
    className,
    placeholderClassName,
    src,
    ref,
    ...rest
}: FallbackImageProps): ReactElement {
    const [failedSource, setFailedSource] = useState<string>()

    if (!src || failedSource === src) {
        const placeholderClasses = [className, "uk-fallback-image__placeholder", placeholderClassName].filter(Boolean).join(" ")

        return decorative ? (
            <div className={placeholderClasses} aria-hidden="true" />
        ) : (
            <div className={placeholderClasses} role="img" aria-label={alt} />
        )
    }

    function attachImage(image: HTMLImageElement | null): void {
        if (typeof ref === "function") {
            ref(image)
        } else if (ref) {
            ref.current = image
        }
        if (image?.complete && image.naturalWidth === 0) {
            setFailedSource(src)
        }
    }

    const classes = ["uk-fallback-image", className].filter(Boolean).join(" ")

    return (
        <img
            {...rest}
            ref={attachImage}
            className={classes}
            alt={decorative ? "" : alt}
            aria-hidden={decorative || undefined}
            src={src}
            onError={() => setFailedSource(src)}
        />
    )
}

export default FallbackImage
