import React from 'react'
import { useRotatable } from '../../hooks/useRotatable'
import './ClockHand.css'

export default function ClockHand() {
    const ref = React.useRef(null)
    const { rotate, value } = useRotatable()

    return (
        <div
            ref={ref}
            className="ClockHand"
            style={{
                transform: `rotate(${value}deg)`
            }}
        >
            <div
                className="ClockHand-body"
                onMouseDown={(event) => {
                    const { x, y, width, height } = ref.current.getBoundingClientRect()
                    rotate(x + width / 2, y + height / 2, event)
                }}
            />
        </div>
    )
}
