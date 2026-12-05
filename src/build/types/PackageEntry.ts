interface PackageEntry {
    source: string
    fileName: string
    external: (string | RegExp)[]
    stylesheet: string
}

export type { PackageEntry as default }
