type ExampleButtonProps = {
    label?: string
}

function ExampleButton({ label }: ExampleButtonProps) {
    return <button className="uk-example-button">{label}</button>
}

export default ExampleButton
