import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findBlockEnd } from "./findBlockEnd.ts"
import { findRules } from "./findRules.ts"
import { effectiveValue } from "./specificity.ts"

const allCss = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")

const FORCED_COLORS_QUERY = "@media (forced-colors: active)"

const withoutBlocksOf = (source: string, header: string): string => {
    let result = source
    let start = result.indexOf(header)
    while (start !== -1) {
        const end = findBlockEnd(result, result.indexOf("{", start))
        result = result.slice(0, start) + result.slice(end + 1)
        start = result.indexOf(header)
    }
    return result
}

const css = withoutBlocksOf(allCss, FORCED_COLORS_QUERY)
const forcedColorsCss = extractMediaBlocks(allCss, "(forced-colors: active)")
const hoverRules = findRules(extractMediaBlocks(allCss, "(hover: hover)"))

const hoverSelectorOf = (component: string): string => {
    const selector = hoverRules.flatMap((rule) => rule.selectors).find((candidate) => candidate.startsWith(`${component}:hover`))
    assert.ok(selector, `regra de hover de ${component} não encontrada`)
    return selector
}

const filter = ".uk-filter-group__button"
const filterActive = `${filter}[aria-pressed="true"]`
const filterHover = hoverSelectorOf(filter)

const chip = ".uk-radio-chip-group__chip"
const input = ".uk-radio-chip-group__input"
const chipChecked = `${chip}:has(${input}:checked)`
const chipDisabled = `${chip}:has(${input}:disabled)`
const chipHover = hoverSelectorOf(chip)

describe("regra efetiva do botão de filtro", () => {
    it("inativo com o ponteiro em cima usa o fundo elevado", () => {
        assert.equal(effectiveValue(css, [filter, filterHover], "background-color"), "var(--bg-raised)")
    })

    it("ativo com o ponteiro em cima mantém o fundo de destaque e o texto forte", () => {
        assert.equal(effectiveValue(css, [filter, filterHover, filterActive], "background-color"), "var(--bg-highlight)")
        assert.equal(effectiveValue(css, [filter, filterHover, filterActive], "color"), "var(--text-strong)")
    })

    it("ativo mantém a borda da marca e a espessura mais grossa", () => {
        assert.equal(effectiveValue(css, [filter, filterHover, filterActive], "border-color"), "var(--brand-variant)")
        assert.equal(effectiveValue(css, [filter, filterActive], "border-width"), "var(--border-width-active)")
    })

    it("nas cores forçadas, ativo usa Highlight e repouso usa ButtonText", () => {
        assert.equal(effectiveValue(forcedColorsCss, [filter, filterActive], "border-color"), "Highlight")
        assert.equal(effectiveValue(forcedColorsCss, [filter], "border-color"), "ButtonText")
    })
})

describe("regra efetiva do botão de filtro dentro do formato que rola", () => {
    const scrollFilter = ".uk-filter-group--scroll .uk-filter-group__button"

    it("ativo com o ponteiro em cima mantém o fundo de destaque, o texto forte e a borda da marca", () => {
        const rules = [filter, scrollFilter, filterHover, filterActive]

        assert.equal(effectiveValue(css, rules, "background-color"), "var(--bg-highlight)")
        assert.equal(effectiveValue(css, rules, "color"), "var(--text-strong)")
        assert.equal(effectiveValue(css, rules, "border-color"), "var(--brand-variant)")
    })

    it("inativo com o ponteiro em cima mantém o fundo elevado", () => {
        assert.equal(effectiveValue(css, [filter, scrollFilter, filterHover], "background-color"), "var(--bg-raised)")
    })

    it("os botões não encolhem", () => {
        assert.equal(effectiveValue(css, [filter, scrollFilter], "flex-shrink"), "0")
    })
})

describe("regra efetiva do chip de escolha única", () => {
    it("sem marca com o ponteiro em cima usa o fundo elevado", () => {
        assert.equal(effectiveValue(css, [chip, chipHover], "background-color"), "var(--bg-raised)")
    })

    it("marcado com o ponteiro em cima mantém o fundo de destaque e o texto forte", () => {
        assert.equal(effectiveValue(css, [chip, chipHover, chipChecked], "background-color"), "var(--bg-highlight)")
        assert.equal(effectiveValue(css, [chip, chipHover, chipChecked], "color"), "var(--text-strong)")
    })

    it("marcado mantém a borda da marca e a espessura mais grossa, mesmo desligado", () => {
        assert.equal(effectiveValue(css, [chip, chipChecked, chipDisabled], "border-color"), "var(--brand-variant)")
        assert.equal(effectiveValue(css, [chip, chipChecked, chipDisabled], "border-width"), "var(--border-width-active)")
    })

    it("desligado mantém a borda tracejada e a opacidade, mesmo marcado", () => {
        assert.equal(effectiveValue(css, [chip, chipChecked, chipDisabled], "border-style"), "dashed")
        assert.equal(effectiveValue(css, [chip, chipChecked, chipDisabled], "opacity"), "0.5")
    })

    it("nas cores forçadas, marcado usa Highlight, repouso usa ButtonText e desligado usa GrayText, inclusive marcado", () => {
        assert.equal(effectiveValue(forcedColorsCss, [chip], "border-color"), "ButtonText")
        assert.equal(effectiveValue(forcedColorsCss, [chip, chipChecked], "border-color"), "Highlight")
        assert.equal(effectiveValue(forcedColorsCss, [chip, chipChecked, chipDisabled], "border-color"), "GrayText")
        assert.equal(effectiveValue(forcedColorsCss, [chip, chipChecked, chipDisabled], "color"), "GrayText")
    })

    it("o hover não se aplica ao desligado", () => {
        assert.match(chipHover, /:not\(:has\(\.uk-radio-chip-group__input:disabled\)\)|:where\(:not\(:has\(\.uk-radio-chip-group__input:disabled\)\)\)/)
    })
})

describe("ícone de confirmação reservado", () => {
    const filterCheck = ".uk-filter-group__check"
    const filterCheckHidden = `${filter}:not([aria-pressed="true"]) ${filterCheck}`
    const chipCheck = ".uk-radio-chip-group__check"
    const chipCheckHidden = `${chip}:not(:has(${input}:checked)) ${chipCheck}`

    it("no botão de filtro inativo o ícone fica invisível mas ocupa o espaço, e no ativo aparece", () => {
        assert.equal(effectiveValue(css, [filterCheck, filterCheckHidden], "visibility"), "hidden")
        assert.equal(effectiveValue(css, [filterCheck], "visibility"), undefined)
        assert.equal(effectiveValue(css, [filterCheck, filterCheckHidden], "display"), "inline-flex")
        assert.equal(effectiveValue(css, [filterCheck, filterCheckHidden], "position"), undefined)
    })

    it("no chip sem marca o ícone fica invisível mas ocupa o espaço, e no marcado aparece", () => {
        assert.equal(effectiveValue(css, [chipCheck, chipCheckHidden], "visibility"), "hidden")
        assert.equal(effectiveValue(css, [chipCheck], "visibility"), undefined)
        assert.equal(effectiveValue(css, [chipCheck, chipCheckHidden], "display"), "inline-flex")
        assert.equal(effectiveValue(css, [chipCheck, chipCheckHidden], "position"), undefined)
    })
})
