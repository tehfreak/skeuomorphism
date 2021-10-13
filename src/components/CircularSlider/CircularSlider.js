import React from 'react'
import { useRotatable } from '../../hooks/useRotatable'
import './CircularSlider.css'

export default function CircularSlider() {
    const ref = React.useRef(null)
    const { rotate, value } = useRotatable()

    return (
        <div
            ref={ref}
            className="CircularSlider"
        >
            <div
                className="CircularSlider-track"
            />

            <div
                className="CircularSlider-thumb"
                onMouseDown={(event) => {
                    const { x, y, width, height } = ref.current.getBoundingClientRect()
                    rotate(x + width / 2, y + height / 2, event)
                }}
                style={{
                    transform: `rotate(${value}deg)`,
                }}
            />
        </div>
    )
}
