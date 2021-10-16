import React from 'react'
import { knobContext } from './Knob'
import './KnobTorso.css'

export default function KnobTorso(props) {
    const { children } = props
    const { rotate, value } = React.useContext(knobContext)
    const ref = React.useRef(null)

    return (
        <div
            ref={ref}
            className="KnobTorso"
            onMouseDown={(event) => {
                const { x, y, width, height } = ref.current.getBoundingClientRect()
                rotate(x + width / 2, y + height / 2, event, value)
            }}
        >
            {children}
            <div
                className="KnobTorso-indicator"
                style={{
                    transform: `rotate(var(--value))`,
                }}
            />
        </div>
    )
}
