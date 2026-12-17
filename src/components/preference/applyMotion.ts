import type MotionValue from "./MotionValue.ts"

const MOTION_ATTRIBUTE = "data-motion"

const applyMotion = (root: Element, value: MotionValue): void => {
    if (value === "system") {
        root.removeAttribute(MOTION_ATTRIBUTE)
        return
    }
    if (root.getAttribute(MOTION_ATTRIBUTE) === value) {
        return
    }
    root.setAttribute(MOTION_ATTRIBUTE, value)
}

export default applyMotion
