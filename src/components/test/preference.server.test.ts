import assert from "node:assert/strict"
import { join } from "node:path"
import { describe, it } from "node:test"
import { runnerImport } from "vite"

const preferenceDirectory = join(import.meta.dirname, "..", "preference")

describe("preferências no servidor", () => {
    it("importa os arquivos de preferência sem janela nem documento", async () => {
        assert.equal(typeof globalThis.window, "undefined")
        assert.equal(typeof globalThis.document, "undefined")
        for (const fileName of ["applyTheme.ts", "applyMotion.ts", "useSystemPreference.ts"]) {
            const { module } = await runnerImport<{ default: unknown }>(join(preferenceDirectory, fileName))
            assert.equal(typeof module.default, "function")
        }
    })
})
