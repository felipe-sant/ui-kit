import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { pathToFileURL } from "node:url"
import { after, before, describe, it } from "node:test"
import { build } from "vite"
import createLibraryConfig from "#src/build/createLibraryConfig.ts"
import findUnprefixedClasses from "#src/styles/findUnprefixedClasses.ts"

const projectRoot = dirname(dirname(import.meta.dirname))
const scriptPath = join(projectRoot, "scripts", "build.ts")
const workFolder = mkdtempSync(join(tmpdir(), "ui-kit-build-"))
const outputFolder = join(workFolder, "dist")
const componentNames = ["AsyncSection", "Badge", "Button", "ButtonLink", "Chip", "ChipsSkeleton", "CopyButton", "DropdownMenu", "FallbackImage", "FilterGroup", "Icon", "IconButton", "Lightbox", "LoadError", "Modal", "MotionToggle", "RadioChipGroup", "Reveal", "SearchInput", "Section", "Skeleton", "SkeletonSwap", "SkipLink", "Spinner", "StateCard", "TextField", "ThemeToggle", "VisuallyHidden"]

describe("comando build", () => {
    before(() => {
        mkdirSync(join(outputFolder, "catalog"), { recursive: true })
        writeFileSync(join(outputFolder, "catalog", "index.html"), "<html></html>")
        execFileSync("node", [scriptPath, outputFolder], { cwd: workFolder })
    })

    it("gera a biblioteca em ESM, os tipos e o tokens.css", () => {
        assert.ok(existsSync(join(outputFolder, "index.js")))
        assert.ok(existsSync(join(outputFolder, "index.d.ts")))
        assert.match(readFileSync(join(outputFolder, "tokens.css"), "utf8"), /--bg-page: #fbf9f5;/)
    })

    it("gera o fonts.css apontando para a pasta de fontes do pacote", () => {
        const fontsCss = readFileSync(join(outputFolder, "fonts.css"), "utf8")

        assert.match(fontsCss, /font-family: "IBM Plex Sans";/)
        assert.match(fontsCss, /url\("\.\.\/fonts\/ibm-plex-sans-latin-400-normal\.woff2"\)/)
    })

    it("publica o arquivo de base", () => {
        assert.match(readFileSync(join(outputFolder, "base.css"), "utf8"), /box-sizing:\s*border-box/)
    })

    it("não gera saída CommonJS nem UMD", () => {
        const files = readdirSync(outputFolder)

        assert.deepEqual(files.filter((file) => /\.(cjs|umd\.js|umd\.cjs)$/.test(file)), [])
    })

    it("não apaga o que já estava na pasta de saída", () => {
        assert.ok(existsSync(join(outputFolder, "catalog", "index.html")))
    })

    it("não deixa import com extensão .ts nos tipos gerados", () => {
        const declaration = readFileSync(join(outputFolder, "index.d.ts"), "utf8")

        assert.doesNotMatch(declaration, /\.tsx?["']/)
        assert.doesNotMatch(declaration, /#src/)
    })

    it("entrega o components.css", () => {
        assert.match(readFileSync(join(outputFolder, "components.css"), "utf8"), /box-sizing:\s*border-box/)
    })

    it("só usa classes com o prefixo uk-: acusa qual classe está errada", () => {
        for (const file of ["tokens.css", "components.css", "base.css"]) {
            assert.deepEqual(findUnprefixedClasses(readFileSync(join(outputFolder, file), "utf8")), [], file)
        }
    })

    it("gera a entrada do módulo de Markdown, os tipos dela e os estilos", () => {
        for (const file of ["markdown.js", "markdown.d.ts", "markdown.css"]) {
            assert.ok(existsSync(join(outputFolder, file)), file)
        }
    })

    it("não leva nada do módulo de Markdown para a biblioteca principal nem para os tipos dela", () => {
        const bundle = readFileSync(join(outputFolder, "index.js"), "utf8")
        const declaration = readFileSync(join(outputFolder, "index.d.ts"), "utf8")

        for (const mention of [/react-markdown/i, /remark/i, /rehype/i, /micromark/i, /lowlight/i, /uk-markdown/, /Markdown/]) {
            assert.doesNotMatch(bundle, mention)
            assert.doesNotMatch(declaration, mention)
        }
    })

    it("chama as bibliotecas de Markdown de fora, sem copiar o código delas", () => {
        const bundle = readFileSync(join(outputFolder, "markdown.js"), "utf8")

        for (const library of ["react-markdown", "remark-gfm", "rehype-slug", "rehype-autolink-headings", "rehype-highlight"]) {
            assert.match(bundle, new RegExp(`from\\s*["']${library}["']`), library)
        }
        assert.doesNotMatch(bundle, /micromark|lowlight|highlight\.js/)
    })

    it("gera só dois arquivos de código, um por entrada, sem arquivo compartilhado", () => {
        const scripts = readdirSync(outputFolder, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".js"))

        assert.deepEqual(scripts.sort(), ["index.js", "markdown.js"])
    })

    it("entrega os estilos do módulo de Markdown só com classes do kit", () => {
        assert.match(readFileSync(join(outputFolder, "markdown.css"), "utf8"), /\.uk-markdown/)
        assert.deepEqual(findUnprefixedClasses(readFileSync(join(outputFolder, "markdown.css"), "utf8")), [])
    })

    it("não cita o componente de exemplo na biblioteca nem nos tipos", () => {
        const bundle = readFileSync(join(outputFolder, "index.js"), "utf8")
        const declaration = readFileSync(join(outputFolder, "index.d.ts"), "utf8")

        assert.doesNotMatch(bundle + declaration, /ExampleButton/)
    })
})

describe("pacote visto por um consumidor", () => {
    const packageJson = JSON.parse(readFileSync(join(projectRoot, "package.json"), "utf8"))
    const consumerFolder = join(workFolder, "consumer")
    const installedPackage = join(consumerFolder, "node_modules", packageJson.name)

    const checkTypes = (file: string): void => {
        execFileSync(
            join(projectRoot, "node_modules", ".bin", "tsc"),
            ["--noEmit", "--strict", "--module", "nodenext", "--moduleResolution", "nodenext", "--types", "", join(consumerFolder, file)],
            { cwd: consumerFolder, stdio: "pipe" }
        )
    }

    before(() => {
        mkdirSync(installedPackage, { recursive: true })
        mkdirSync(join(consumerFolder, "node_modules", "@types"), { recursive: true })
        symlinkSync(join(projectRoot, "node_modules", "react"), join(consumerFolder, "node_modules", "react"))
        symlinkSync(join(projectRoot, "node_modules", "react-dom"), join(consumerFolder, "node_modules", "react-dom"))
        symlinkSync(join(projectRoot, "node_modules", "@types", "react"), join(consumerFolder, "node_modules", "@types", "react"))
        const stagedPackage = join(workFolder, "staged")
        mkdirSync(stagedPackage, { recursive: true })
        for (const entry of ["package.json", "LICENSE", "fonts"]) {
            cpSync(join(projectRoot, entry), join(stagedPackage, entry), { recursive: true })
        }
        cpSync(outputFolder, join(stagedPackage, "dist"), { recursive: true })
        execFileSync("npm", ["pack", "--pack-destination", workFolder], { cwd: stagedPackage, stdio: "ignore" })
        const tarball = readdirSync(workFolder).find((file) => file.endsWith(".tgz"))
        assert.ok(tarball)
        execFileSync("tar", ["-xzf", join(workFolder, tarball), "--strip-components=1", "-C", installedPackage])
        writeFileSync(join(consumerFolder, "index.ts"), `import * as kit from "${packageJson.name}"\nexport default kit\n`)
    })

    it("resolve a biblioteca e os dois arquivos de estilo pelos caminhos públicos", () => {
        const resolveFromConsumer = createRequire(join(consumerFolder, "index.js")).resolve

        assert.ok(resolveFromConsumer(`${packageJson.name}/tokens.css`).endsWith("tokens.css"))
        assert.ok(resolveFromConsumer(`${packageJson.name}/components.css`).endsWith("components.css"))
    })

    it("resolve o arquivo de estilos do módulo de Markdown pelo caminho público", () => {
        const resolveFromConsumer = createRequire(join(consumerFolder, "index.js")).resolve

        assert.ok(resolveFromConsumer(`${packageJson.name}/markdown.css`).endsWith(join("dist", "markdown.css")))
    })

    it("resolve a entrada do módulo de Markdown pelo caminho público e traz os tipos dela", () => {
        const resolved = execFileSync(
            "node",
            ["--input-type=module", "-e", `process.stdout.write(import.meta.resolve("${packageJson.name}/markdown"))`],
            { cwd: consumerFolder, encoding: "utf8" }
        )

        assert.ok(resolved.endsWith("/dist/markdown.js"), resolved)
        assert.ok(existsSync(join(installedPackage, "dist", "markdown.d.ts")))
    })

    it("instala só o que o pacote publica: sem o catálogo", () => {
        assert.ok(existsSync(join(installedPackage, "dist", "index.js")))
        assert.equal(existsSync(join(installedPackage, "dist", "catalog")), false)
    })

    it("exporta exatamente os componentes do kit e nada do apoio a testes", async () => {
        const kit = await import(pathToFileURL(join(installedPackage, "dist", "index.js")).href)

        assert.deepEqual(Object.keys(kit).sort(), [...componentNames].sort())
    })

    it("passa na checagem de tipos usando os componentes do kit e os tipos de ícone", () => {
        writeFileSync(
            join(consumerFolder, "index.ts"),
            [
                `import { ${componentNames.join(", ")} } from "${packageJson.name}"`,
                `import type { IconName, IconSize, MotionValue, ThemeValue } from "${packageJson.name}"`,
                `const iconName: IconName = "close"`,
                `const iconSize: IconSize = 24`,
                `const themeValue: ThemeValue = "system"`,
                `const motionValue: MotionValue = "full"`,
                `export default { ${componentNames.join(", ")}, iconName, iconSize, themeValue, motionValue }`,
                ""
            ].join("\n")
        )

        checkTypes("index.ts")
    })

    it("passa na checagem de tipos usando o componente do módulo de Markdown", () => {
        writeFileSync(
            join(consumerFolder, "markdownUsage.ts"),
            [
                `import { Markdown } from "${packageJson.name}/markdown"`,
                `export default Markdown({ content: "# Título" })`,
                ""
            ].join("\n")
        )

        checkTypes("markdownUsage.ts")
    })

    it("recusa o módulo de Markdown sem o texto", () => {
        writeFileSync(
            join(consumerFolder, "markdownInvalid.ts"),
            [`import { Markdown } from "${packageJson.name}/markdown"`, `export default Markdown({})`, ""].join("\n")
        )

        assert.throws(() => checkTypes("markdownInvalid.ts"))
    })

    it("recusa nome e tamanho de ícone inválidos", () => {
        writeFileSync(
            join(consumerFolder, "invalid.ts"),
            [
                `import type { IconName, IconSize } from "${packageJson.name}"`,
                `export const iconName: IconName = "naoExiste"`,
                `export const iconSize: IconSize = 99`,
                ""
            ].join("\n")
        )

        assert.throws(() => checkTypes("invalid.ts"))
    })

    it("não deixa import com extensão .ts nem alias interno nos tipos instalados", () => {
        const declarations = readdirSync(join(installedPackage, "dist"), { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".d.ts"))

        assert.ok(declarations.length > componentNames.length)
        for (const file of declarations) {
            const content = readFileSync(join(installedPackage, "dist", file), "utf8")

            assert.doesNotMatch(content, /from\s*["'][^"']*\.tsx?["']/, file)
            assert.doesNotMatch(content, /#src\//, file)
        }
    })

    it("aponta main e types para a biblioteca gerada", () => {
        assert.equal(packageJson.main, "./dist/index.js")
        assert.equal(packageJson.types, "./dist/index.d.ts")
    })
})

describe("configuração da biblioteca", () => {
    const componentOutput = join(workFolder, "component")

    after(() => rmSync(workFolder, { recursive: true, force: true }))

    it("mantém o React fora do código gerado", async () => {
        await build({
            ...createLibraryConfig(join(projectRoot, "src", "testing", "ExampleButton.tsx"), componentOutput),
            logLevel: "silent",
            configFile: false
        })

        const bundle = readFileSync(join(componentOutput, "index.js"), "utf8")
        assert.match(bundle, /from\s*["']react\/jsx-runtime["']/)
        assert.doesNotMatch(bundle, /react\.production|SECRET_INTERNALS|react-jsx-runtime/)
    })
})
