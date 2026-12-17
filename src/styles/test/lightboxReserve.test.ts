import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { describe, it } from "node:test"
import { removeMediaBlocks } from "./cssOutsideMedia.ts"
import { extractMediaBlocks } from "./extractMediaBlocks.ts"
import { findRules } from "./findRules.ts"

const css = readFileSync(join(import.meta.dirname, "..", "components.css"), "utf8")
const cssOutsideMedia = removeMediaBlocks(css)
const forcedColorsCss = extractMediaBlocks(css, "(forced-colors: active)")

const declarationsIn = (source: string, selector: string): string => {
    const rules = findRules(source).filter((candidate) => candidate.selectors.join() === selector)
    assert.ok(rules.length > 0, `regra ${selector} não encontrada`)
    return rules.map((rule) => rule.declarations).join(";")
}

const declarationsOfSelector = (source: string, selector: string): string => {
    const rules = findRules(source).filter((candidate) => candidate.selectors.includes(selector))
    assert.ok(rules.length > 0, `regra ${selector} não encontrada`)
    return rules.map((rule) => rule.declarations).join(";")
}

const reserveRules = (): string =>
    findRules(css)
        .filter((rule) => rule.selectors.some((selector) => /uk-lightbox__(figure--reserved|stage|frame)/.test(selector)))
        .map((rule) => rule.declarations)
        .join(";")

describe("reserva do espaço da imagem na ampliação, no components.css", () => {
    const figure = ".uk-lightbox__figure--reserved"
    const frame = ".uk-lightbox__frame"

    it("a figura com reserva tem altura definida pelo espaço livre da ampliação", () => {
        const declarations = declarationsIn(cssOutsideMedia, figure)

        assert.match(declarations, /flex:\s*1 1 0/)
        assert.match(declarations, /min-height:\s*0/)
        assert.match(declarations, /width:\s*100%/)
    })

    it("a figura é a única região que rola, na vertical, e nunca de lado", () => {
        const declarations = declarationsIn(cssOutsideMedia, figure)

        assert.match(declarations, /overflow-y:\s*auto/)
        assert.match(declarations, /overflow-x:\s*hidden/)
    })

    it("a figura é uma grade com a linha da imagem a partir do piso e a da legenda pelo conteúdo", () => {
        const declarations = declarationsIn(cssOutsideMedia, figure)

        assert.match(declarations, /display:\s*grid/)
        assert.match(declarations, /grid-template-rows:\s*minmax\(var\(--uk-lightbox-image-min\),\s*1fr\)\s*auto/)
    })

    it("o piso da imagem é uma variável local feita de tokens de espaço, sem número solto", () => {
        const declarations = declarationsIn(cssOutsideMedia, figure)

        assert.match(declarations, /--uk-lightbox-image-min:\s*calc\(var\(--space-16\)\s*\*\s*2\)/)
    })

    it("a linha da imagem é um contêiner de tamanho que centraliza a moldura", () => {
        const declarations = declarationsIn(cssOutsideMedia, ".uk-lightbox__stage")

        assert.match(declarations, /container-type:\s*size/)
        assert.match(declarations, /align-self:\s*stretch/)
        assert.match(declarations, /display:\s*flex/)
        assert.match(declarations, /align-items:\s*center/)
        assert.match(declarations, /justify-content:\s*center/)
        assert.match(declarations, /min-height:\s*0/)
    })

    it("a moldura mantém a proporção pela variável e cabe no espaço da linha da imagem", () => {
        const declarations = declarationsIn(cssOutsideMedia, frame)

        assert.match(declarations, /aspect-ratio:\s*var\(--uk-lightbox-ratio\)/)
        assert.match(declarations, /width:\s*min\(100cqw,\s*calc\(100cqh \* var\(--uk-lightbox-ratio\)\)\)/)
    })

    it("antes da medida por contêiner há uma declaração de reserva, limitada à largura e à altura visíveis da tela", () => {
        const declarations = declarationsIn(cssOutsideMedia, frame)

        assert.ok(declarations.indexOf("width: 100%") !== -1 && declarations.indexOf("width: 100%") < declarations.indexOf("100cqw"))
        assert.match(declarations, /max-width:\s*100%/)
        assert.match(declarations, /max-height:\s*90dvh/)
    })

    it("a moldura tem o fundo neutro de imagem que ainda não apareceu", () => {
        assert.match(declarationsIn(cssOutsideMedia, frame), /background-color:\s*var\(--bg-placeholder\)/)
    })

    it("a imagem preenche a moldura, inteira e sem corte, e a regra de altura de hoje fica de fora", () => {
        const declarations = declarationsIn(cssOutsideMedia, ".uk-lightbox__frame .uk-lightbox__image")

        assert.match(declarations, /width:\s*100%/)
        assert.match(declarations, /height:\s*100%/)
        assert.match(declarations, /max-height:\s*none/)
        assert.match(declarationsIn(cssOutsideMedia, ".uk-lightbox__image"), /max-height:\s*90vh/)
        assert.match(declarationsIn(cssOutsideMedia, ".uk-lightbox__image"), /object-fit:\s*contain/)
    })

    it("a figura focável usa o anel de foco do kit", () => {
        const declarations = declarationsIn(cssOutsideMedia, `${figure}:focus-visible`)

        assert.match(declarations, /outline:\s*var\(--border-width-active\) solid var\(--focus-ring\)/)
        assert.match(declarations, /outline-offset:\s*var\(--focus-offset\)/)
    })

    it("as regras novas medem a altura da tela em dvh, sem vh", () => {
        const declarations = reserveRules()

        assert.match(declarations, /dvh/)
        assert.doesNotMatch(declarations, /\d(vh)\b/)
    })

    it("as regras novas não usam cor solta", () => {
        assert.doesNotMatch(reserveRules(), /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/)
    })

    it("em cores forçadas a moldura ganha contorno na cor do texto do sistema, sem mudar o tamanho", () => {
        const declarations = declarationsIn(forcedColorsCss, frame)

        assert.match(declarations, /outline:\s*var\(--border-width\) solid CanvasText/)
        assert.doesNotMatch(declarations, /(^|[\s;])border:/)
    })

    it("em cores forçadas o contorno fica por dentro da moldura, para a figura não cortar as laterais", () => {
        assert.match(declarationsIn(forcedColorsCss, frame), /outline-offset:\s*calc\(var\(--border-width\) \* -1\)/)
    })

    it("as legendas ficam todas na mesma célula da grade e a maior define a altura", () => {
        assert.match(declarationsIn(cssOutsideMedia, ".uk-lightbox__captions"), /display:\s*grid/)
        assert.match(declarationsIn(cssOutsideMedia, ".uk-lightbox__captions .uk-lightbox__caption"), /grid-area:\s*1 \/ 1/)
    })

    it("a legenda atual fica alinhada ao topo, com a sobra transparente embaixo", () => {
        const declarations = declarationsIn(cssOutsideMedia, ".uk-lightbox__captions .uk-lightbox__caption")

        assert.match(declarations, /align-self:\s*start/)
        assert.doesNotMatch(declarationsIn(cssOutsideMedia, ".uk-lightbox__captions"), /background/)
    })

    it("a faixa de fundo cobre só o texto da legenda, em texto de corpo", () => {
        const declarations = declarationsOfSelector(cssOutsideMedia, ".uk-lightbox__caption")

        assert.match(declarations, /background-color:\s*var\(--bg-raised\)/)
        assert.match(declarations, /color:\s*var\(--text-body\)/)
        assert.match(declarationsIn(cssOutsideMedia, ".uk-lightbox__captions .uk-lightbox__caption"), /justify-self:\s*center/)
    })

    it("a legenda que não é a atual fica invisível", () => {
        assert.match(declarationsIn(cssOutsideMedia, ".uk-lightbox__caption--hidden"), /visibility:\s*hidden/)
    })

    it("a legenda longa quebra dentro da largura da moldura, sem rolagem lateral", () => {
        const declarations = declarationsIn(cssOutsideMedia, ".uk-lightbox__captions .uk-lightbox__caption")

        assert.match(declarations, /overflow-wrap:\s*anywhere/)
        assert.match(declarations, /min-width:\s*0/)
        assert.match(declarations, /max-width:\s*100%/)
    })
})
