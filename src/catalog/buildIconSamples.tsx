import { renderToStaticMarkup } from "react-dom/server"
import Icon from "../components/Icon.tsx"
import iconNames from "../components/icon/iconNames.ts"
import type IconSample from "./IconSample.ts"

const CATALOG_ICON_SIZE = 24

const buildIconSamples = (): IconSample[] =>
    iconNames.map((name) => ({
        name,
        markup: renderToStaticMarkup(<Icon name={name} size={CATALOG_ICON_SIZE} />)
    }))

export default buildIconSamples
