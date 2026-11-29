import axe from "axe-core"

async function runAxe(container: Element): Promise<string[]> {
    const results = await axe.run(container)
    return results.violations.map((violation) => `${violation.id}: ${violation.help}`)
}

export default runAxe
