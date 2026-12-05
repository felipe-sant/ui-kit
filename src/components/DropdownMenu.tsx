import { useEffect, useId, useRef, useState, type ReactElement } from "react"
import Button from "./Button.tsx"
import IconButton from "./IconButton.tsx"
import type IconName from "./icon/IconName.ts"

type DropdownMenuItem = {
    id: string
    label: string
}

type DropdownMenuProps = {
    label: string
    icon?: IconName
    items: DropdownMenuItem[]
    onSelect: (id: string) => void
}

function DropdownMenu({ label, icon, items }: DropdownMenuProps): ReactElement {
    const [open, setOpen] = useState(false)
    const triggerId = useId()
    const listId = useId()
    const listRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (open) {
            listRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus()
        }
    }, [open])

    const triggerProps = {
        id: triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": open,
        "aria-controls": listId,
        onClick: () => setOpen((wasOpen) => !wasOpen)
    } as const

    return (
        <div className="uk-dropdown-menu">
            {icon === undefined ? (
                <Button {...triggerProps} variant="secondary" icon="chevronDown" iconPosition="end">
                    {label}
                </Button>
            ) : (
                <IconButton {...triggerProps} icon={icon} label={label} />
            )}
            <div ref={listRef} id={listId} role="menu" aria-labelledby={triggerId} className="uk-dropdown-menu__list" hidden={!open}>
                {items.map((item) => (
                    <button key={item.id} type="button" role="menuitem" tabIndex={-1} className="uk-dropdown-menu__item">
                        {item.label}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default DropdownMenu
