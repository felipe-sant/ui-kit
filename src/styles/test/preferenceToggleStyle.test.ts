import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"

import { effectiveValue, type ElementState } from "./cascade.ts"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)

const HOVER_MEDIA = "(hover: hover)"
const FORCED_COLORS_MEDIA = "(forced-colors: active)"

type Control = {
    name: string
    iconClasses: string[]
    labeledClasses: string[]
    selectedAttribute: [string, string]
    unselectedAttribute: [string, string]
}

const controls: Control[] = [
    {
        name: "opção do controle de tema",
        iconClasses: ["uk-icon-button", "uk-theme-toggle__option"],
        labeledClasses: ["uk-button", "uk-button--ghost", "uk-theme-toggle__option"],
        selectedAttribute: ["aria-checked", "true"],
        unselectedAttribute: ["aria-checked", "false"]
    },
    {
        name: "botão do controle de movimento",
        iconClasses: ["uk-icon-button", "uk-motion-toggle"],
        labeledClasses: ["uk-button", "uk-button--ghost", "uk-motion-toggle"],
        selectedAttribute: ["aria-pressed", "true"],
        unselectedAttribute: ["aria-pressed", "false"]
    }
]

const build = (classes: string[], attribute: [string, string], states: string[] = []): ElementState => ({
    classes,
    attributes: { [attribute[0]]: attribute[1] },
    states
})

const SELECTED_PADDING = "calc(var(--space-2) - (var(--border-width-active) - var(--border-width)))"
const SELECTED_SIDE_PADDING = "calc(var(--space-4) - (var(--border-width-active) - var(--border-width)))"

controls.forEach((control) => {
    describe(`${control.name}: indicação de selecionado pela cascata`, () => {
        const unselected = (classes: string[], states: string[] = []) => build(classes, control.unselectedAttribute, states)
        const selected = (classes: string[], states: string[] = []) => build(classes, control.selectedAttribute, states)

        for (const [format, classes] of [["só ícone", control.iconClasses], ["com texto", control.labeledClasses]] as const) {
            it(`${format}, não selecionado: borda de 1px em border-control, fundo transparente e texto do corpo`, () => {
                const element = unselected(classes)

                assert.equal(effectiveValue(css, element, "border"), "var(--border-width) solid var(--border-control)")
                assert.equal(effectiveValue(css, element, "background-color"), "transparent")
                assert.equal(effectiveValue(css, element, "color"), "var(--text-body)")
            })

            it(`${format}, selecionado: borda de 2px em text-strong, fundo bg-highlight e texto forte`, () => {
                const element = selected(classes)

                assert.equal(effectiveValue(css, element, "border"), "var(--border-width-active) solid var(--text-strong)")
                assert.equal(effectiveValue(css, element, "background-color"), "var(--bg-highlight)")
                assert.equal(effectiveValue(css, element, "color"), "var(--text-strong)")
            })

            it(`${format}: nunca usa brand-variant como borda`, () => {
                assert.doesNotMatch(effectiveValue(css, selected(classes), "border") ?? "", /brand-variant/)
            })

            it(`${format}, hover: só vale com ponteiro, e o não selecionado ganha bg-raised em vez de bg-highlight`, () => {
                const element = unselected(classes, [":hover"])

                assert.equal(effectiveValue(css, element, "background-color"), "transparent")
                assert.equal(effectiveValue(css, element, "background-color", [HOVER_MEDIA]), "var(--bg-raised)")
                assert.equal(effectiveValue(css, element, "color", [HOVER_MEDIA]), "var(--text-strong)")
            })

            it(`${format}, hover: o selecionado mantém o próprio fundo`, () => {
                const element = selected(classes, [":hover"])

                assert.equal(effectiveValue(css, element, "background-color", [HOVER_MEDIA]), "var(--bg-highlight)")
            })

            it(`${format}, desabilitado: sem efeito de hover, borda tracejada e opacidade reduzida`, () => {
                const element = unselected(classes, [":hover", ":disabled"])

                assert.equal(effectiveValue(css, element, "background-color", [HOVER_MEDIA]), "transparent")
                assert.equal(effectiveValue(css, element, "border"), "var(--border-width) dashed var(--border-control)")
                assert.equal(effectiveValue(css, element, "opacity"), "0.5")
                assert.equal(effectiveValue(css, element, "cursor"), "not-allowed")
            })

            it(`${format}, alto contraste: borda ButtonText e, selecionado, Highlight com a espessura ativa`, () => {
                assert.equal(
                    effectiveValue(css, unselected(classes), "border", [FORCED_COLORS_MEDIA]),
                    "var(--border-width) solid ButtonText"
                )
                assert.equal(
                    effectiveValue(css, selected(classes), "border", [FORCED_COLORS_MEDIA]),
                    "var(--border-width-active) solid Highlight"
                )
                assert.equal(effectiveValue(css, selected(classes), "color", [FORCED_COLORS_MEDIA]), "ButtonText")
            })

            it(`${format}, alto contraste, desabilitado: borda tracejada e texto GrayText`, () => {
                const element = unselected(classes, [":disabled"])

                assert.equal(effectiveValue(css, element, "border", [FORCED_COLORS_MEDIA]), "var(--border-width) dashed GrayText")
                assert.equal(effectiveValue(css, element, "color", [FORCED_COLORS_MEDIA]), "GrayText")
            })

            it(`${format}: transiciona cor, fundo e borda com dur-fast`, () => {
                const transition = effectiveValue(css, unselected(classes), "transition") ?? ""

                for (const property of ["color", "background-color", "border-color"]) {
                    assert.match(transition, new RegExp(`${property} var\\(--dur-fast\\) ease`))
                }
            })
        }

        it("só ícone: tem o alvo mínimo de toque e conta a borda dentro do tamanho", () => {
            const element = unselected(control.iconClasses)

            assert.equal(effectiveValue(css, element, "width"), "var(--hit-min)")
            assert.equal(effectiveValue(css, element, "height"), "var(--hit-min)")
            assert.equal(effectiveValue(css, element, "box-sizing"), "border-box")
        })

        it("com texto: altura mínima do alvo, fonte pequena, cantos do kit e quebra de palavra longa", () => {
            const element = unselected(control.labeledClasses)

            assert.equal(effectiveValue(css, element, "min-height"), "var(--hit-min)")
            assert.equal(effectiveValue(css, element, "font-size"), "var(--font-size-body-sm)")
            assert.equal(effectiveValue(css, element, "font-weight"), "500")
            assert.equal(effectiveValue(css, element, "overflow-wrap"), "anywhere")
        })

        it("com texto: o preenchimento compensa a borda mais grossa do selecionado", () => {
            const normal = unselected(control.labeledClasses)
            const chosen = selected(control.labeledClasses)

            assert.equal(effectiveValue(css, normal, "padding-left"), "var(--space-4)")
            assert.equal(effectiveValue(css, normal, "padding-top"), "var(--space-2)")
            assert.equal(effectiveValue(css, chosen, "padding-left"), SELECTED_SIDE_PADDING)
            assert.equal(effectiveValue(css, chosen, "padding-top"), SELECTED_PADDING)
        })

        it("desabilitado e selecionado: mantém a borda grossa e tracejada, em text-strong", () => {
            const element = selected(control.iconClasses, [":disabled"])

            assert.equal(effectiveValue(css, element, "border"), "var(--border-width-active) dashed var(--text-strong)")
        })

        it("tira as transições com movimento reduzido, pelas duas vias", () => {
            const selector = control.iconClasses[1]
            assert.ok(selector)
            const className = selector

            assert.match(
                css,
                new RegExp(
                    `@media \\(prefers-reduced-motion: reduce\\)\\s*\\{[^@]*:root:not\\(\\[data-motion\\]\\) \\.${className}\\s*(,[^{]*)?\\{\\s*transition:\\s*none`
                )
            )
            assert.match(cssOutsideMedia, new RegExp(`:root\\[data-motion="reduced"\\] \\.${className}\\s*(,[^{]*)?\\{\\s*transition:\\s*none`))
            assert.doesNotMatch(cssOutsideMedia, new RegExp(`:root:not\\(\\[data-motion\\]\\) \\.${className}`))
        })
    })
})

describe("grupo do controle de tema", () => {
    const group = (variant: string): ElementState => ({ classes: ["uk-theme-toggle", `uk-theme-toggle--${variant}`], attributes: {}, states: [] })
    const MOBILE_MEDIA = "(max-width: 40rem)"

    it("deixa as opções lado a lado, separadas por space-2, e quebra a linha se não couberem", () => {
        const element = group("icon")

        assert.equal(effectiveValue(css, element, "display"), "flex")
        assert.equal(effectiveValue(css, element, "flex-wrap"), "wrap")
        assert.equal(effectiveValue(css, element, "gap"), "var(--space-2)")
    })

    it("no celular, o formato com texto ocupa a largura toda", () => {
        assert.equal(effectiveValue(css, group("labeled"), "width"), undefined)
        assert.equal(effectiveValue(css, group("labeled"), "width", [MOBILE_MEDIA]), "100%")
        assert.equal(effectiveValue(css, group("icon"), "width", [MOBILE_MEDIA]), undefined)
    })

    it("no celular, as opções com texto dividem a linha sem estourar", () => {
        const option: ElementState = {
            classes: ["uk-button", "uk-button--ghost", "uk-theme-toggle__option"],
            attributes: { "aria-checked": "false" },
            states: []
        }

        assert.equal(effectiveValue(css, option, "flex", [MOBILE_MEDIA]), "1 1 auto")
        assert.equal(effectiveValue(css, option, "min-width", [MOBILE_MEDIA]), "0")
    })
})
