import { runnerImport } from "vite"
import renderOnServer from "./renderOnServer.ts"
import type ServerSample from "./ServerSample.ts"
import type { ServerSamples } from "./ServerSample.ts"

const describeError = (error: unknown): string => (error instanceof Error ? error.message : String(error))

const checkExport = async (entryPath: string, name: string, sample: ServerSample): Promise<string[]> => {
    let html: string
    try {
        html = await renderOnServer(entryPath, name, sample.props)
    } catch (error) {
        return [`erro ao renderizar ${name}: ${describeError(error)}`]
    }
    if (sample.emptyOnServer && html !== "") {
        return [`marcado como vazio no servidor, mas renderizou conteúdo: ${name}`]
    }
    if (!sample.emptyOnServer && html === "") {
        return [`vazio sem a marca de vazio no servidor: ${name}`]
    }
    return []
}

const checkExportsOnServer = async (entryPath: string, samples: ServerSamples): Promise<string[]> => {
    const { module } = await runnerImport<Record<string, unknown>>(entryPath)
    const exportedNames = Object.keys(module)
    const problems: string[] = []
    for (const name of exportedNames) {
        const sample = samples[name]
        if (sample === undefined) {
            problems.push(`sem amostra: ${name}`)
        } else {
            problems.push(...(await checkExport(entryPath, name, sample)))
        }
    }
    for (const name of Object.keys(samples)) {
        if (!exportedNames.includes(name)) {
            problems.push(`amostra sem exportação: ${name}`)
        }
    }
    return problems
}

export default checkExportsOnServer
