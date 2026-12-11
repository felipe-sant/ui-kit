import { createElement, type ComponentType } from "react"
import { renderToString } from "react-dom/server"
import { runnerImport } from "vite"

const renderOnServer = async (modulePath: string, exportName: string, props: object): Promise<string> => {
    const { module } = await runnerImport<Record<string, ComponentType<object> | undefined>>(modulePath)
    const component = module[exportName]
    if (typeof component !== "function") {
        throw new Error(`O módulo não tem a exportação ${exportName}`)
    }
    return renderToString(createElement(component, props))
}

export default renderOnServer
