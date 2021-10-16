import React from 'react'

const STEP = 0

export function useRotation({ onRotation }) {
    const onRotationRef = React.useRef()
    onRotationRef.current = onRotation

    const rotationRef = React.useRef()
    const [ active, setActive ] = React.useState(false)

    const rotate = React.useCallback((x, y, event, value = 0) => {
        const { clientX:ox, clientY:oy } = event
        rotationRef.current = { x, y, ox, oy, value }
        setActive(true)
    }, [
        rotationRef,
        setActive,
    ])

    const handleRotated = React.useCallback((event) => {
        const { clientX, clientY } = event
        const { current:rotation } = rotationRef
        const rad = getAngle(rotation.x, rotation.y, rotation.ox, rotation.oy, clientX, clientY)
        const ang = rad * 180 / Math.PI
        const delta = ang
        rotation.ox = clientX
        rotation.oy = clientY
        rotation.value += delta
        const { current:onRotation } = onRotationRef

        let value = rotation.value
        if (STEP) {
            value = Math.round(rotation.value / STEP) * STEP
        }

        onRotation(value, rotation)
    }, [
        rotationRef,
        onRotationRef,
    ])

    React.useLayoutEffect(() => {
        if (!active) {
            return
        }

        function handleRotationStop(event) {
            setActive(false)
        }

        function handleRotation(event) {
            event.preventDefault()
            handleRotated(event)
        }

        document.addEventListener('mousemove', handleRotation, { passive:false })
        document.addEventListener('mouseup', handleRotationStop, { passive:true })
        document.addEventListener('mouseleave', handleRotationStop, { passive:false })

        return () => {
            if (active) {
                document.removeEventListener('mousemove', handleRotation)
                document.removeEventListener('mouseup', handleRotationStop)
                document.removeEventListener('mouseleave', handleRotationStop)
            }
        }
    }, [
        active,
        setActive,
        rotationRef,
        handleRotated,
    ])

    return {
        rotate,
        active,
    }
}

function getAngle(cx, cy, ox, oy, nx, ny) {
    const x1 = ox - cx
    const y1 = oy - cy
    const x2 = nx - cx
    const y2 = ny - cy
    const d1 = Math.sqrt(x1 * x1 + y1 * y1)
    const d2 = Math.sqrt(x2 * x2 + y2 * y2)
    return Math.asin((x1 / d1) * (y2 / d2) - (y1 / d1) * (x2 / d2))
}
