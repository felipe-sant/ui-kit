import assert from "node:assert/strict"
import { describe, it } from "node:test"
import type { UrlTransform } from "react-markdown"

import transformMarkdownUrl from "../transformMarkdownUrl.ts"

type MarkdownElement = Parameters<UrlTransform>[2]

const link = { tagName: "a" } as MarkdownElement
const image = { tagName: "img" } as MarkdownElement

const transformLink = (address: string): string | null | undefined => transformMarkdownUrl(address, "href", link)
const transformImage = (address: string): string | null | undefined => transformMarkdownUrl(address, "src", image)

describe("endereço de link", () => {
    for (const address of ["https://a.com", "http://a.com", "mailto:a@b.com", "./guia", "../a", "guia.md", "#instalacao", "/docs/a", "a?x=1:2", "HTTPS://A.COM"]) {
        it(`mantém ${address}`, () => {
            assert.equal(transformLink(address), address)
        })
    }

    for (const address of ["javascript:alert(1)", "JavaScript:alert(1)", "  javascript:x", "\tjavascript:x", "\n javascript:x", "java\tscript:alert(1)", "vbscript:x", "data:text/html,x", "ftp://a.com", "​javascript:x", "\u0001javascript:x"]) {
        it(`descarta ${JSON.stringify(address)}`, () => {
            assert.equal(transformLink(address), undefined)
        })
    }

    for (const address of ["", "   ", "\t\n"]) {
        it(`descarta o endereço vazio ${JSON.stringify(address)}`, () => {
            assert.equal(transformLink(address), undefined)
        })
    }

    for (const address of ["//host/x", "//host", "///x", "\\\\host", "/\\host", "\\/host", "  //host/x", "/\t/host"]) {
        it(`descarta o endereço de outro site sem protocolo ${JSON.stringify(address)}`, () => {
            assert.equal(transformLink(address), undefined)
        })
    }
})

describe("endereço de imagem", () => {
    for (const address of ["https://a.com/x.png", "http://a.com/x.png", "./x.png", "x.png", "/img/x.png"]) {
        it(`mantém ${address}`, () => {
            assert.equal(transformImage(address), address)
        })
    }

    for (const address of ["data:image/png;base64,x", "javascript:x", "mailto:a@b.com", "MAILTO:a@b.com", "ftp://a.com/x.png", "//host/x.png", "\\\\host\\x.png"]) {
        it(`descarta ${address}`, () => {
            assert.equal(transformImage(address), undefined)
        })
    }

    it("descarta o endereço vazio", () => {
        assert.equal(transformImage(""), undefined)
    })
})

describe("resultado do filtro", () => {
    it("nunca devolve texto vazio para um endereço descartado", () => {
        for (const address of ["", "javascript:x", "//host"]) {
            assert.notEqual(transformLink(address), "")
            assert.notEqual(transformImage(address), "")
        }
    })
})
