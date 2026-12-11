import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import renderOnServer from "#src/testing/renderOnServer.ts"

const entry = join(import.meta.dirname, "..", "..", "index.ts")

const props = {
    label: "Ações",
    items: [
        { id: "editar", label: "Editar" },
        { id: "excluir", label: "Excluir" }
    ],
    onSelect: () => {}
}

describe("DropdownMenu no servidor", () => {
    it("fechado, é renderizado sem erro, com o botão fechado e a lista escondida", async () => {
        const html = await renderOnServer(entry, "DropdownMenu", props)

        assert.match(html, /aria-expanded="false"/)
        assert.match(html, /role="menu"[^>]*hidden/)
    })

    it("com ícone, é renderizado sem erro", async () => {
        const html = await renderOnServer(entry, "DropdownMenu", { ...props, icon: "menu" })

        assert.match(html, /aria-label="Ações"/)
    })
})
