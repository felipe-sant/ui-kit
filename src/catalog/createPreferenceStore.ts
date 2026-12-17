type Persistence<Value> = {
    load: () => Value | undefined
    save: (value: Value) => void
}

type PreferenceStore<Value> = {
    subscribe: (onChange: () => void) => () => void
    getSnapshot: () => Value
    getServerSnapshot: () => Value
    set: (value: Value) => void
}

const createPreferenceStore = <Value>(initial: Value, persistence?: Persistence<Value>): PreferenceStore<Value> => {
    const listeners = new Set<() => void>()
    let current = initial
    let loaded = false

    const load = (): void => {
        if (loaded) {
            return
        }
        loaded = true
        current = persistence?.load() ?? initial
    }

    return {
        subscribe: (onChange) => {
            listeners.add(onChange)
            return () => listeners.delete(onChange)
        },
        getSnapshot: () => {
            load()
            return current
        },
        getServerSnapshot: () => initial,
        set: (value) => {
            loaded = true
            current = value
            persistence?.save(value)
            listeners.forEach((listener) => listener())
        }
    }
}

export type { PreferenceStore }
export default createPreferenceStore
