import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, before, describe, it } from "node:test"

const repositoryRoot = join(import.meta.dirname, "..", "..")
const packageName = "@felipe-sant/ui-kit"
const installTimeoutInMilliseconds = 180000
const styleFiles = ["tokens.css", "fonts.css", "base.css", "components.css", "markdown.css"]
const markdownLibraries = ["react-markdown", "remark-gfm", "rehype-slug", "rehype-autolink-headings", "rehype-highlight"]
const consumerTools = ["react", "react-dom", "@types/react", "@types/react-dom", "typescript", "vite"]
const typeCheckSettings = [
    { name: "módulos modernos do Node", module: "nodenext", moduleResolution: "nodenext" },
    { name: "empacotador", module: "esnext", moduleResolution: "bundler" },
]

const publishedEntries = ["package.json", "LICENSE", "README.md", "CHANGELOG.md", "fonts"]

const lockedPackages: Record<string, { version: string }> = JSON.parse(readFileSync(join(repositoryRoot, "package-lock.json"), "utf8")).packages

function lockedSpecifier(name: string): string {
    const locked = lockedPackages[`node_modules/${name}`]
    assert.ok(locked, `${name} não está no arquivo de travamento`)
    return `${name}@${locked.version}`
}

function run(command: string, args: string[], cwd: string): string {
    return execFileSync(command, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] })
}

function npmInstall(cwd: string, specifiers: string[]): void {
    run("npm", ["install", "--prefer-offline", "--no-audit", "--no-fund", "--save-exact", ...specifiers], cwd)
}

function packIsolatedCopy(packageFolder: string, packFolder: string): string {
    mkdirSync(packageFolder)
    for (const entry of publishedEntries) {
        cpSync(join(repositoryRoot, entry), join(packageFolder, entry), { recursive: true })
    }
    run("node", ["scripts/build.ts", join(packageFolder, "dist")], repositoryRoot)
    const [packed] = JSON.parse(run("npm", ["pack", "--json", "--pack-destination", packFolder], packageFolder)) as { filename: string }[]
    assert.ok(packed, "o npm não devolveu o arquivo do pacote")
    return join(packFolder, packed.filename)
}

function writeProjectFile(projectFolder: string, name: string, content: string): void {
    writeFileSync(join(projectFolder, name), content)
}

function libraryUsage(importSpecifiers: string[]): string {
    return [
        ...importSpecifiers.map((specifier) => `import "${specifier}"`),
        `import { Button, TextField, Modal, Skeleton } from "${packageName}"`,
        `import type { IconName } from "${packageName}"`,
        `export const iconName: IconName = "check"`,
        `export const app = (<main><Button>Salvar</Button><TextField label="Nome" /><Skeleton /><Modal open={false} onClose={() => {}} title="Aviso" closeLabel="Fechar">Texto</Modal></main>)`,
        "",
    ].join("\n")
}

describe("projeto limpo que instala o pacote gerado", { timeout: 600000 }, () => {
    const workFolder = mkdtempSync(join(tmpdir(), "ui-kit-consumer-"))
    const packageFolder = join(workFolder, "package")
    const packFolder = join(workFolder, "pack")
    const projectFolder = join(workFolder, "project")
    let tarballPath = ""

    before(() => {
        mkdirSync(packFolder)
        mkdirSync(projectFolder)
        tarballPath = packIsolatedCopy(packageFolder, packFolder)
        writeProjectFile(projectFolder, "package.json", JSON.stringify({ name: "consumer", private: true, type: "module" }))
        npmInstall(projectFolder, [tarballPath, ...consumerTools.map(lockedSpecifier)])
    })

    function runTypeCheck(configFile: string): void {
        try {
            run("npx", ["tsc", "-p", configFile], projectFolder)
        } catch (failure) {
            const { stdout } = failure as { stdout?: string }
            assert.fail(stdout ?? String(failure))
        }
    }

    after(() => {
        rmSync(workFolder, { recursive: true, force: true })
    })

    describe("sem os pacotes opcionais do Markdown", () => {
        it("não instala nenhum pacote do Markdown", () => {
            const installed = readdirSync(join(projectFolder, "node_modules"))

            assert.deepEqual(installed.filter((name) => markdownLibraries.includes(name)), [])
        })

        for (const settings of typeCheckSettings) {
            it(`passa na checagem de tipos com ${settings.name}`, () => {
                writeProjectFile(projectFolder, "app.tsx", libraryUsage([]))
                writeProjectFile(projectFolder, `tsconfig.${settings.moduleResolution}.json`, JSON.stringify({
                    compilerOptions: { target: "ES2022", module: settings.module, moduleResolution: settings.moduleResolution, strict: true, jsx: "react-jsx", noEmit: true, skipLibCheck: false, types: [] },
                    files: ["app.tsx"],
                }))

                runTypeCheck(`tsconfig.${settings.moduleResolution}.json`)
            })
        }

        it("o exemplo do guia de uso passa na checagem de tipos", () => {
            const guide = readFileSync(join(repositoryRoot, "README.md"), "utf8")
            const example = guide.match(/```tsx\n(import \{ useState \}[\s\S]*?)```/)?.[1]
            assert.ok(example, "o guia não traz o exemplo de uso")
            writeProjectFile(projectFolder, "guideExample.tsx", example)
            writeProjectFile(projectFolder, "tsconfig.guide.json", JSON.stringify({
                compilerOptions: { target: "ES2022", module: "esnext", moduleResolution: "bundler", strict: true, jsx: "react-jsx", noEmit: true, types: [] },
                files: ["guideExample.tsx"],
            }))

            runTypeCheck("tsconfig.guide.json")
        })

        it("renderiza os componentes no servidor sem navegador", () => {
            writeProjectFile(projectFolder, "server.mjs", [
                `import { createElement } from "react"`,
                `import { renderToString } from "react-dom/server"`,
                `import { Button, TextField, Skeleton, Spinner } from "${packageName}"`,
                `const html = renderToString(createElement("main", null, createElement(Button, null, "Salvar"), createElement(TextField, { label: "Nome" }), createElement(Skeleton), createElement(Spinner)))`,
                `console.log(html)`,
                "",
            ].join("\n"))

            const html = run("node", ["server.mjs"], projectFolder)

            assert.match(html, /uk-button/)
            assert.match(html, /Salvar/)
        })

        it("gera com o empacotador os cinco estilos, as fontes e os dois temas", () => {
            writeProjectFile(projectFolder, "index.html", `<!doctype html><html><body><script type="module" src="./main.tsx"></script></body></html>\n`)
            writeProjectFile(projectFolder, "main.tsx", libraryUsage(styleFiles.map((file) => `${packageName}/${file}`)))

            run("npx", ["vite", "build"], projectFolder)

            const assets = readdirSync(join(projectFolder, "dist", "assets"))
            const css = assets.filter((file) => file.endsWith(".css")).map((file) => readFileSync(join(projectFolder, "dist", "assets", file), "utf8")).join("\n")
            assert.ok(assets.some((file) => file.endsWith(".woff2")), "nenhuma fonte na saída")
            assert.match(css, /\.uk-button/)
            assert.match(css, /\[data-theme=["']?dark["']?\]/)
            assert.match(css, /prefers-color-scheme:\s*dark/)
            assert.match(css, /@font-face/)
            assert.match(css, /\.uk-markdown/)
        })
    })

    describe("com os pacotes opcionais do Markdown", () => {
        before(() => {
            npmInstall(projectFolder, markdownLibraries.map(lockedSpecifier))
        })

        it("renderiza um texto de exemplo no servidor", () => {
            writeProjectFile(projectFolder, "markdown.mjs", [
                `import { createElement } from "react"`,
                `import { renderToString } from "react-dom/server"`,
                `import { Markdown } from "${packageName}/markdown"`,
                `console.log(renderToString(createElement(Markdown, { content: "# Título\\n\\n| a | b |\\n| - | - |\\n| 1 | 2 |" })))`,
                "",
            ].join("\n"))

            const html = run("node", ["markdown.mjs"], projectFolder)

            assert.match(html, /<h1/)
            assert.match(html, /<table/)
        })

        for (const settings of typeCheckSettings) {
            it(`passa na checagem de tipos do Markdown com ${settings.name}`, () => {
                writeProjectFile(projectFolder, "markdownUsage.tsx", [
                    `import { Markdown } from "${packageName}/markdown"`,
                    `export const page = <Markdown content="# Olá" />`,
                    "",
                ].join("\n"))
                writeProjectFile(projectFolder, `tsconfig.markdown.${settings.moduleResolution}.json`, JSON.stringify({
                    compilerOptions: { target: "ES2022", module: settings.module, moduleResolution: settings.moduleResolution, strict: true, jsx: "react-jsx", noEmit: true, skipLibCheck: true, types: [] },
                    files: ["markdownUsage.tsx"],
                }))

                runTypeCheck(`tsconfig.markdown.${settings.moduleResolution}.json`)
            })
        }
    })
})
