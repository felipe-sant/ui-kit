import { describe, it, expect, expectTypeOf } from "vitest"
import iconNames from "../icon/iconNames.ts"
import type IconName from "../icon/IconName.ts"
import type IconSize from "../icon/IconSize.ts"

describe("contrato dos ícones", () => {
    it("a lista de ícones tem os 23 nomes do kit", () => {
        expect([...iconNames].sort()).toEqual(
            [
                "search",
                "close",
                "chevronLeft",
                "chevronRight",
                "chevronDown",
                "download",
                "menu",
                "moon",
                "sun",
                "spinner",
                "pin",
                "check",
                "alert",
                "mail",
                "file",
                "zoomIn",
                "star",
                "motion",
                "settings",
                "copy",
                "arrowRight",
                "arrowLeft",
                "filter"
            ].sort()
        )
    })

    it("a lista não repete nomes e não traz os ícones de marca", () => {
        expect(new Set(iconNames).size).toBe(iconNames.length)
        expect(iconNames).not.toContain("github")
        expect(iconNames).not.toContain("linkedin")
    })

    it("o tipo de nome aceita os nomes do kit e recusa marca e nome inventado", () => {
        expectTypeOf<"search">().toExtend<IconName>()
        expectTypeOf<"star">().toExtend<IconName>()
        expectTypeOf<"github">().not.toExtend<IconName>()
        expectTypeOf<"linkedin">().not.toExtend<IconName>()
        expectTypeOf<"inventado">().not.toExtend<IconName>()
        expectTypeOf<IconName>().toEqualTypeOf<(typeof iconNames)[number]>()
    })

    it("o tipo de tamanho vai de 12 a 20 e recusa 11 e 21", () => {
        expectTypeOf<12>().toExtend<IconSize>()
        expectTypeOf<16>().toExtend<IconSize>()
        expectTypeOf<20>().toExtend<IconSize>()
        expectTypeOf<11>().not.toExtend<IconSize>()
        expectTypeOf<21>().not.toExtend<IconSize>()
    })
})
