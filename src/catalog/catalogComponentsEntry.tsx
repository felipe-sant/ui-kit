import componentSamples from "./componentSamples.tsx"
import hydrateComponentSamples from "./hydrateComponentSamples.tsx"
import { catalogHeaderThemeSample } from "./preferenceSamples.tsx"

hydrateComponentSamples(document, [catalogHeaderThemeSample, ...componentSamples])
