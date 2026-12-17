import type DesignTokens from "#src/tokens/types/DesignTokens.ts"
import type PlainToken from "#src/tokens/types/PlainToken.ts"
import type TextStyleGroup from "#src/tokens/types/TextStyleGroup.ts"
import type ThemedToken from "#src/tokens/types/ThemedToken.ts"
import colorGroupLabels from "./colorGroupLabels.ts"
import escapeHtml from "./escapeHtml.ts"
import type IconSample from "./IconSample.ts"
import type RenderedComponentSample from "./RenderedComponentSample.ts"
import groupTokensByPrefix from "./groupTokensByPrefix.ts"
import THEME_OPTIONS from "./catalogThemeOptions.ts"
import initThemeSwitcher from "./initThemeSwitcher.ts"

const SAMPLE_TEXT = "Desenvolvedor full stack em TypeScript"
const SAMPLE_LABEL_TEXT = "Rótulo em caixa alta"
const SAMPLE_PARAGRAPH_TEXT = "Um texto compacto ocupa várias linhas, e a altura de linha define o espaço entre elas, mesmo quando a frase é longa o bastante para quebrar."

const THEME_SCRIPT = `(${initThemeSwitcher.toString()})(document, ${JSON.stringify(THEME_OPTIONS)})`

const renderSwatch = (token: ThemedToken): string => {
    const name = escapeHtml(token.name)
    return `<article class="catalog-swatch">
    <div class="catalog-swatch-color" style="background-color: var(--${name})"></div>
    <div class="catalog-swatch-body">
        <span class="catalog-token-name">--${name}</span>
        <span class="catalog-token-values">claro ${escapeHtml(token.value?.light ?? "")} · escuro ${escapeHtml(token.value?.dark ?? "")}</span>
        <p class="catalog-token-usage">${escapeHtml(token.usage ?? "")}</p>
    </div>
</article>`
}

const renderColors = (tokens: ThemedToken[]): string => {
    if (tokens.length === 0) {
        return ""
    }
    const groups = groupTokensByPrefix(tokens).map((group) => {
        const translatedLabel = Object.hasOwn(colorGroupLabels, group.prefix) ? colorGroupLabels[group.prefix] : undefined
        const label = escapeHtml(translatedLabel ?? group.prefix)
        return `<h3 class="catalog-group-title">${label}</h3>
<div class="catalog-grid">${group.tokens.map(renderSwatch).join("\n")}</div>`
    })
    return `<section id="cores"><h2 class="catalog-section-title">Cores</h2>${groups.join("\n")}</section>`
}

const renderSpecimens = (groups: TextStyleGroup[]): string =>
    groups
        .map((group) => {
            const family = escapeHtml(group.family)
            const specimens = group.styles.map((style) => {
                const name = escapeHtml(style.name)
                const letterSpacingDeclaration = style.letterSpacing
                    ? `; letter-spacing: var(--letter-spacing-${name})`
                    : ""
                const letterSpacingMeta = style.letterSpacing ? ` · letras ${escapeHtml(style.letterSpacing)}` : ""
                return `<div class="catalog-specimen">
    <p class="catalog-specimen-meta">${name} · ${family} · ${escapeHtml(style.fontSize)} · linha ${escapeHtml(style.lineHeight)} · peso ${style.fontWeight}${letterSpacingMeta} · ${escapeHtml(style.usage ?? "")}</p>
    <p class="catalog-specimen-sample" style="font-family: var(--font-${family}); font-size: var(--font-size-${name}); line-height: var(--line-height-${name}); font-weight: var(--font-weight-${name})${letterSpacingDeclaration}">${SAMPLE_TEXT}</p>
</div>`
            })
            return `<h3 class="catalog-group-title">${escapeHtml(group.name)}</h3>\n${specimens.join("\n")}`
        })
        .join("\n")

const renderTypography = (groups: TextStyleGroup[]): string =>
    groups.length === 0 ? "" : `<section id="tipografia"><h2 class="catalog-section-title">Tipografia</h2>${renderSpecimens(groups)}</section>`

const renderLooseToken = (token: PlainToken, property: string, sample: string): string => {
    const name = escapeHtml(token.name)
    return `<div class="catalog-specimen">
    <p class="catalog-specimen-meta">--${name} · ${escapeHtml(token.value)}</p>
    <p class="catalog-specimen-sample" style="${property}: var(--${name})">${sample}</p>
    <p class="catalog-token-usage">${escapeHtml(token.usage ?? "")}</p>
</div>`
}

const renderTextScale = (tokens: DesignTokens): string => {
    const rows = [
        ...(tokens.fontWeight?.tokens ?? []).map((token) => renderLooseToken(token, "font-weight", SAMPLE_TEXT)),
        ...(tokens.letterSpacing?.tokens ?? []).map((token) => renderLooseToken(token, "letter-spacing", SAMPLE_LABEL_TEXT)),
        ...(tokens.lineHeight?.tokens ?? []).map((token) => renderLooseToken(token, "line-height", SAMPLE_PARAGRAPH_TEXT))
    ]
    return rows.length === 0 ? "" : `<section id="escala-de-texto"><h2 class="catalog-section-title">Escala de texto</h2>${rows.join("\n")}</section>`
}

const renderSpacing = (tokens: PlainToken[]): string => {
    if (tokens.length === 0) {
        return ""
    }
    const rows = tokens.map((token) => {
        const name = escapeHtml(token.name)
        return `<div class="catalog-spacing-row">
    <span class="catalog-spacing-label">${name} · ${escapeHtml(token.value)}</span>
    <div class="catalog-spacing-bar" style="width: var(--${name})"></div>
    <span class="catalog-token-usage">${escapeHtml(token.usage ?? "")}</span>
</div>`
    })
    return `<section id="espaco"><h2 class="catalog-section-title">Espaço</h2>${rows.join("\n")}</section>`
}

const renderRadius = (tokens: PlainToken[]): string => {
    if (tokens.length === 0) {
        return ""
    }
    const boxes = tokens.map((token) => {
        const name = escapeHtml(token.name)
        return `<div>
    <div class="catalog-shape-box" style="border-radius: var(--${name})"></div>
    <p class="catalog-specimen-meta">--${name} · ${escapeHtml(token.value)}</p>
    <p class="catalog-token-usage">${escapeHtml(token.usage ?? "")}</p>
</div>`
    })
    return `<section id="raio"><h2 class="catalog-section-title">Raio</h2><div class="catalog-grid">${boxes.join("\n")}</div></section>`
}

const renderShadows = (tokens: ThemedToken[]): string => {
    if (tokens.length === 0) {
        return ""
    }
    const boxes = tokens.map((token) => {
        const name = escapeHtml(token.name)
        return `<div>
    <div class="catalog-shape-box" style="border-radius: var(--radius); box-shadow: var(--${name})"></div>
    <p class="catalog-specimen-meta">--${name}</p>
    <p class="catalog-token-usage">${escapeHtml(token.usage ?? "")}</p>
</div>`
    })
    return `<section id="sombra"><h2 class="catalog-section-title">Sombra</h2><div class="catalog-grid">${boxes.join("\n")}</div></section>`
}

const renderIcons = (samples: IconSample[]): string => {
    if (samples.length === 0) {
        return ""
    }
    const cells = samples.map(
        (sample) => `<div class="catalog-icon">${sample.markup}
    <span class="catalog-icon-name">${escapeHtml(sample.name)}</span>
</div>`
    )
    return `<section id="icones"><h2 class="catalog-section-title">Ícones</h2><div class="catalog-icon-grid">${cells.join("\n")}</div></section>`
}

const renderComponents = (samples: RenderedComponentSample[]): string => {
    if (samples.length === 0) {
        return ""
    }
    const articles = samples.map(
        (sample) => `<article class="catalog-component">
    <h3 class="catalog-group-title">${escapeHtml(sample.title)}</h3>
    <p class="catalog-token-usage">${escapeHtml(sample.legend)}</p>
    <div class="catalog-component-sample" data-component-sample="${escapeHtml(sample.name)}">${sample.markup}</div>
</article>`
    )
    return `<section id="componentes"><h2 class="catalog-section-title">Componentes</h2>${articles.join("\n")}</section>`
}

const buildCatalogHtml = (
    tokens: DesignTokens,
    iconSamples: IconSample[] = [],
    componentSamples: RenderedComponentSample[] = [],
    headerThemeToggleMarkup = ""
): string => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Catálogo do ui-kit</title>
<link rel="stylesheet" href="fonts.css">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="catalog.css">
<script>${THEME_SCRIPT}</script>
</head>
<body>
<header class="catalog-header">
    <a href="#componentes" class="uk-skip-link">Pular para os componentes</a>
    <h1 class="catalog-title">Catálogo do ui-kit</h1>
    <div class="catalog-theme-toggle" data-component-sample="catalog-header-theme">${headerThemeToggleMarkup}</div>
</header>
<main class="catalog-page">
${renderColors(tokens.color?.tokens ?? [])}
${renderTypography(tokens.type?.groups ?? [])}
${renderTextScale(tokens)}
${renderSpacing(tokens.spacing?.tokens ?? [])}
${renderRadius(tokens.radius?.tokens ?? [])}
${renderShadows(tokens.shadow?.tokens ?? [])}
${renderIcons(iconSamples)}
${renderComponents(componentSamples)}
</main>
<script>${THEME_SCRIPT}</script>
<script src="components.js"></script>
</body>
</html>
`

export default buildCatalogHtml
