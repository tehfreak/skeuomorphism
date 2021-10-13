import React from 'react'

export function useRotatable() {
    const [ active, setActive ] = React.useState(false)
    const [ rotation, setRotation ] = React.useState(null)
    const [ value, setValue ] = React.useState(null)

    const handleRotated = React.useCallback((event) => {
        const { clientX, clientY } = event

        setRotation((rotation) => {
            const rad = Math.atan2(clientY - rotation.y, clientX - rotation.x)
            const ang = rad * (180 / Math.PI) + 90
            const value = normalizeAngle(ang)
            setValue(value)
            return rotation
        })

        return value
    }, [value])

    const rotate = React.useCallback((x, y, event) => {
        const rotation = { x, y }
        setRotation(rotation)
        setActive(true)

        if (event) {
            handleRotated(event)
        }
    }, [setRotation, handleRotated])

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
        setRotation,
        handleRotated,
    ])

    return {
        rotate,
        rotation,
        value,
    }
}

function normalizeAngle(angle) {
    const mod = angle % 360
    return mod < 0 ? 360 + mod : mod
}
