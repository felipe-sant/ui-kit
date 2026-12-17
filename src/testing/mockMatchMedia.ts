type MatchMediaMock = {
    setMatches: (query: string, matches: boolean) => void
    listenerCount: (query: string) => number
    subscriptionCount: (query: string) => number
    restore: () => void
}

class MockMediaQueryList extends EventTarget implements MediaQueryList {
    readonly media: string
    onchange: MediaQueryList["onchange"] = null
    matches: boolean
    listeners = new Set<EventListenerOrEventListenerObject>()
    subscriptions = 0

    constructor(media: string, matches: boolean) {
        super()
        this.media = media
        this.matches = matches
    }

    addEventListener(...args: Parameters<EventTarget["addEventListener"]>): void {
        const [, listener] = args
        if (listener) {
            this.listeners.add(listener)
            this.subscriptions += 1
        }
        super.addEventListener(...args)
    }

    removeEventListener(...args: Parameters<EventTarget["removeEventListener"]>): void {
        const [, listener] = args
        if (listener) {
            this.listeners.delete(listener)
        }
        super.removeEventListener(...args)
    }

    addListener(): void {}

    removeListener(): void {}
}

const installMatchMedia = (initial: Record<string, boolean> = {}): MatchMediaMock => {
    const original = window.matchMedia
    const listsByQuery = new Map<string, MockMediaQueryList>()

    const listOf = (query: string): MockMediaQueryList => {
        const existing = listsByQuery.get(query)
        if (existing) {
            return existing
        }
        const created = new MockMediaQueryList(query, initial[query] ?? false)
        listsByQuery.set(query, created)
        return created
    }

    window.matchMedia = listOf

    return {
        setMatches: (query, matches) => {
            const list = listOf(query)
            list.matches = matches
            list.dispatchEvent(new Event("change"))
        },
        listenerCount: (query) => listOf(query).listeners.size,
        subscriptionCount: (query) => listOf(query).subscriptions,
        restore: () => {
            window.matchMedia = original
        }
    }
}

export type { MatchMediaMock }
export default installMatchMedia
