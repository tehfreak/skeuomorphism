import React from 'react'
import { useRotation } from '../../hooks/useRotation'
import './Knob.css'

export const knobContext = React.createContext(null)

export default function Knob(props) {
    const { children, min = Infinity, max = Infinity } = props
    const [ value, setValue ] = React.useState(0)
    const [ rotation, setRotation ] = React.useState()

    const { rotate, active } = useRotation({
        onRotation: (value, rotation) => {
            if (isFinite(min) && isFinite(max)) {
                if (value < min) {
                    value = min
                } else if (value > max) {
                    value = max
                }
            }

            setValue(value)
            setRotation(rotation)
        }
    })

    const knobContextValue = React.useMemo(() => {
        return {
            min,
            max,
            rotate,
            value,
        }
    }, [
        min,
        max,
        rotate,
        value,
    ])

    return (
        <knobContext.Provider value={knobContextValue}>
            <div
                className="Knob"
                style={{
                    '--value': `${value}deg`,
                    '--valueNegative': `${-value}deg`,
                }}
            >
                {children}
            </div>
        </knobContext.Provider>
    )
}
