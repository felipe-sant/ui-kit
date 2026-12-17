import { cpSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { runnerImport } from "vite"
import tokens from "#tokens/tokens.json" with { type: "json" }
import buildComponentsScript from "#src/catalog/buildComponentsScript.ts"
import buildCatalogHtml from "#src/catalog/buildCatalogHtml.ts"
import buildFontsCss from "#src/tokens/buildFontsCss.ts"
import buildTokensCss from "#src/tokens/buildTokensCss.ts"
import type ComponentSample from "#src/catalog/ComponentSample.ts"
import type RenderedComponentSample from "#src/catalog/RenderedComponentSample.ts"
import type IconSample from "#src/catalog/IconSample.ts"
import type DesignTokens from "#src/tokens/types/DesignTokens.ts"

const DEFAULT_OUTPUT_FOLDER = "dist/catalog"
const CATALOG_FONTS_PATH = "fonts"

const projectRoot = dirname(import.meta.dirname)
const outputFolder = process.argv[2] ?? DEFAULT_OUTPUT_FOLDER
const designTokens: DesignTokens = tokens

const { module: iconSamplesModule } = await runnerImport<{ default: () => IconSample[] }>(
    join(projectRoot, "src", "catalog", "buildIconSamples.tsx")
)

const { module: componentSamplesModule } = await runnerImport<{ default: ComponentSample[] }>(
    join(projectRoot, "src", "catalog", "componentSamples.tsx")
)
const { module: renderComponentSamplesModule } = await runnerImport<{
    default: (samples: ComponentSample[]) => RenderedComponentSample[]
}>(join(projectRoot, "src", "catalog", "renderComponentSamples.tsx"))

const { module: preferenceSamplesModule } = await runnerImport<{ catalogHeaderThemeSample: ComponentSample }>(
    join(projectRoot, "src", "catalog", "preferenceSamples.tsx")
)
const [headerThemeSample] = renderComponentSamplesModule.default([preferenceSamplesModule.catalogHeaderThemeSample])

mkdirSync(outputFolder, { recursive: true })
writeFileSync(join(outputFolder, "index.html"), buildCatalogHtml(
        designTokens,
        iconSamplesModule.default(),
        renderComponentSamplesModule.default(componentSamplesModule.default),
        headerThemeSample?.markup
    ))
writeFileSync(join(outputFolder, "fonts.css"), buildFontsCss(designTokens, CATALOG_FONTS_PATH))
writeFileSync(join(outputFolder, "tokens.css"), buildTokensCss(designTokens))
cpSync(join(projectRoot, "src", "catalog", "catalog.css"), join(outputFolder, "catalog.css"))
cpSync(join(projectRoot, "src", "styles", "components.css"), join(outputFolder, "components.css"))
cpSync(join(projectRoot, "fonts"), join(outputFolder, "fonts"), { recursive: true })
await buildComponentsScript(projectRoot, outputFolder)
