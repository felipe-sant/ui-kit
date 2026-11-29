import type DesignTokens from "../tokens/types/DesignTokens.ts"
import type PlainToken from "../tokens/types/PlainToken.ts"
import type TextStyleGroup from "../tokens/types/TextStyleGroup.ts"
import type ThemedToken from "../tokens/types/ThemedToken.ts"
import colorGroupLabels from "./colorGroupLabels.ts"
import escapeHtml from "./escapeHtml.ts"
import groupTokensByPrefix from "./groupTokensByPrefix.ts"

const SAMPLE_TEXT = "Desenvolvedor full stack em TypeScript"

const THEME_CHOICES = [
    { value: "auto", label: "Automático" },
    { value: "light", label: "Claro" },
    { value: "dark", label: "Escuro" }
]

const THEME_STORAGE_KEY = "ui-kit-catalog-theme"

const THEME_SCRIPT = `
const storageKey = ${JSON.stringify(THEME_STORAGE_KEY)}
const buttons = document.querySelectorAll("[data-theme-choice]")
const readChoice = () => {
    try {
        return localStorage.getItem(storageKey) || "auto"
    } catch {
        return "auto"
    }
}
const saveChoice = (choice) => {
    try {
        localStorage.setItem(storageKey, choice)
    } catch {}
}
const applyChoice = (choice) => {
    if (choice === "auto") {
        document.documentElement.removeAttribute("data-theme")
    } else {
        document.documentElement.setAttribute("data-theme", choice)
    }
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.themeChoice === choice)))
}
buttons.forEach((button) => {
    button.addEventListener("click", () => {
        saveChoice(button.dataset.themeChoice)
        applyChoice(button.dataset.themeChoice)
    })
})
applyChoice(readChoice())
`

const renderThemeToggle = (): string =>
    THEME_CHOICES.map(
        ({ value, label }) =>
            `<button type="button" class="catalog-theme-button" data-theme-choice="${value}" aria-pressed="false">${label}</button>`
    ).join("")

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
        const label = escapeHtml(colorGroupLabels[group.prefix] ?? group.prefix)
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

const buildCatalogHtml = (tokens: DesignTokens): string => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Catálogo do ui-kit</title>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="catalog.css">
</head>
<body>
<header class="catalog-header">
    <h1 class="catalog-title">Catálogo do ui-kit</h1>
    <div class="catalog-theme-toggle" role="group" aria-label="Tema">${renderThemeToggle()}</div>
</header>
<main class="catalog-page">
${renderColors(tokens.color?.tokens ?? [])}
${renderTypography(tokens.type?.groups ?? [])}
${renderSpacing(tokens.spacing?.tokens ?? [])}
${renderRadius(tokens.radius?.tokens ?? [])}
${renderShadows(tokens.shadow?.tokens ?? [])}
</main>
<script>${THEME_SCRIPT}</script>
</body>
</html>
`

export default buildCatalogHtml
