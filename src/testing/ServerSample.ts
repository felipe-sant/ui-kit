interface ServerSample {
    props: object
    emptyOnServer?: true
}

type ServerSamples = Record<string, ServerSample>

export type { ServerSample as default, ServerSamples }
