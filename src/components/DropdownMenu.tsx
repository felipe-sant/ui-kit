import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement } from "react"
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

function DropdownMenu({ label, icon, items, onSelect }: DropdownMenuProps): ReactElement {
    const [open, setOpen] = useState(false)
    const triggerId = useId()
    const listId = useId()
    const listRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (open) {
            listRef.current?.querySelector<HTMLElement>("[role=menuitem]")?.focus()
        }
    }, [open])

    function getMenuItems(): HTMLElement[] {
        return Array.from(listRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? [])
    }

    function focusItemAt(position: number): void {
        const menuItems = getMenuItems()
        menuItems[(position + menuItems.length) % menuItems.length]?.focus()
    }

    function handleKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
        const current = getMenuItems().indexOf(document.activeElement as HTMLElement)

        if (event.key === "ArrowDown") {
            focusItemAt(current + 1)
        } else if (event.key === "ArrowUp") {
            focusItemAt(current - 1)
        } else if (event.key === "Home") {
            focusItemAt(0)
        } else if (event.key === "End") {
            focusItemAt(-1)
        } else {
            return
        }
        event.preventDefault()
    }

    function handleSelect(id: string): void {
        onSelect(id)
        setOpen(false)
        triggerRef.current?.focus()
    }

    const triggerProps = {
        id: triggerId,
        ref: triggerRef,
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
            <div ref={listRef} id={listId} role="menu" aria-labelledby={triggerId} className="uk-dropdown-menu__list"
                hidden={!open}
                onKeyDown={handleKeyDown}
            >
                {items.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        tabIndex={-1}
                        className="uk-dropdown-menu__item"
                        onClick={() => handleSelect(item.id)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default DropdownMenu
