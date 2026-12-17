import { useLayoutEffect, useRef, useState, type ReactElement, type ReactNode } from "react"

type RevealProps = {
    children: ReactNode
    step?: number
}

const MIN_STEP = 0
const MAX_STEP = 5
const BELOW_FOLD_RATIO = 0.88
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"
const MOTION_ATTRIBUTE = "data-motion"
const REDUCED_MOTION_VALUE = "reduced"

function clampStep(step: number): number {
    if (Number.isNaN(step)) {
        return MIN_STEP
    }
    return Math.min(MAX_STEP, Math.max(MIN_STEP, Math.round(step)))
}

function prefersReducedMotion(): boolean {
    const pageMode = document.documentElement.getAttribute(MOTION_ATTRIBUTE)
    if (pageMode !== null) {
        return pageMode === REDUCED_MOTION_VALUE
    }
    return typeof window.matchMedia === "function" && window.matchMedia(REDUCED_MOTION_QUERY).matches
}

const SCROLLING_OVERFLOWS = ["auto", "scroll"]

function visibleLimit(container: HTMLElement): number {
    let limit = window.innerHeight * BELOW_FOLD_RATIO
    for (let ancestor = container.parentElement; ancestor; ancestor = ancestor.parentElement) {
        if (SCROLLING_OVERFLOWS.includes(getComputedStyle(ancestor).overflowY)) {
            limit = Math.min(limit, ancestor.getBoundingClientRect().bottom)
        }
    }
    return limit
}

function Reveal({ children, step = MIN_STEP }: RevealProps): ReactElement {
    const containerRef = useRef<HTMLDivElement>(null)
    const [hidden, setHidden] = useState(false)

    useLayoutEffect(() => {
        const container = containerRef.current
        if (!container || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) {
            return
        }
        if (container.getBoundingClientRect().top < visibleLimit(container)) {
            return
        }

        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                reveal()
            }
        })
        const mediaQuery = typeof window.matchMedia === "function" ? window.matchMedia(REDUCED_MOTION_QUERY) : null
        const attributeObserver = typeof MutationObserver === "undefined" ? null : new MutationObserver(revealWhenReduced)

        function stopListening() {
            observer.disconnect()
            attributeObserver?.disconnect()
            mediaQuery?.removeEventListener("change", revealWhenReduced)
            container?.removeEventListener("focusin", reveal)
        }

        function reveal() {
            stopListening()
            setHidden(false)
        }

        function revealWhenReduced() {
            if (prefersReducedMotion()) {
                reveal()
            }
        }

        observer.observe(container)
        attributeObserver?.observe(document.documentElement, { attributes: true, attributeFilter: [MOTION_ATTRIBUTE] })
        mediaQuery?.addEventListener("change", revealWhenReduced)
        container.addEventListener("focusin", reveal)
        setHidden(true)

        return stopListening
    }, [])

    const classes = ["uk-reveal", `uk-reveal--step-${clampStep(step)}`, hidden && "uk-reveal--hidden"].filter(Boolean).join(" ")

    return (
        <div ref={containerRef} className={classes}>
            {children}
        </div>
    )
}

export default Reveal
