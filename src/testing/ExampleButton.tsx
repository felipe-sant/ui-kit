import type { ReactElement } from "react"

type ExampleButtonProps = {
    label?: string
}

function ExampleButton({ label }: ExampleButtonProps): ReactElement {
    return <button className="uk-example-button">{label}</button>
}

export default ExampleButton
