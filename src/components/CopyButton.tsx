import { useEffect, useRef, useState } from "react"
import type { ComponentProps, MouseEvent, ReactElement } from "react"
import Button from "./Button.tsx"
import VisuallyHidden from "./VisuallyHidden.tsx"

const FEEDBACK_DURATION_MS = 2200

type CopyResult = "success" | "failure"

const ICONS = { idle: "copy", success: "check", failure: "alert" } as const

type CopyButtonProps = Omit<ComponentProps<typeof Button>, "icon" | "iconPosition" | "loading"> & {
    text: string
    successLabel: string
    failureLabel: string
}

async function copyToClipboard(text: string): Promise<CopyResult> {
    try {
        await navigator.clipboard.writeText(text)
        return "success"
    } catch {
        return "failure"
    }
}

function CopyButton({
    text,
    successLabel,
    failureLabel,
    children,
    className,
    onClick,
    variant = "secondary",
    ...rest
}: CopyButtonProps): ReactElement {
    const [result, setResult] = useState<CopyResult>()
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined)
    const attemptRef = useRef(0)
    const isMountedRef = useRef(true)

    useEffect(() => {
        isMountedRef.current = true
        return () => {
            isMountedRef.current = false
            clearTimeout(timeoutRef.current)
        }
    }, [])

    async function handleClick(event: MouseEvent<HTMLButtonElement>): Promise<void> {
        onClick?.(event)
        const attempt = ++attemptRef.current
        const copyResult = await copyToClipboard(text)
        if (!isMountedRef.current || attempt !== attemptRef.current) {
            return
        }
        clearTimeout(timeoutRef.current)
        setResult(copyResult)
        timeoutRef.current = setTimeout(() => setResult(undefined), FEEDBACK_DURATION_MS)
    }

    const labels = [
        { key: "idle", text: children, active: result === undefined },
        { key: "success", text: successLabel, active: result === "success" },
        { key: "failure", text: failureLabel, active: result === "failure" }
    ]
    const announcement = result === "success" ? successLabel : result === "failure" ? failureLabel : ""
    const classes = [result && `uk-copy-button--${result}`, className].filter(Boolean).join(" ")

    return (
        <>
            <Button
                {...rest}
                variant={variant}
                className={classes}
                icon={ICONS[result ?? "idle"]}
                onClick={handleClick}
            >
                <span className="uk-copy-button__labels">
                    {labels.map(({ key, text, active }) => (
                        <span key={key} className="uk-copy-button__label" aria-hidden={active ? undefined : true}>
                            {text}
                        </span>
                    ))}
                </span>
            </Button>
            <VisuallyHidden role="status">{announcement}</VisuallyHidden>
        </>
    )
}

export default CopyButton
