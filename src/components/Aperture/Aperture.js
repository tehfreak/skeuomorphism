import React from 'react'
import { useRotatable } from '../../hooks/useRotatable'
import './Aperture.css'

export default function Aperture() {
    const ref = React.useRef(null)
    const { rotate, value } = useRotatable()

    return (
        <div
            ref={ref}
            className="Aperture"
            style={{
                transform: `rotate3d(1,0,0, 0deg)`
            }}
        >
            <div
                className="Aperture-blades"
                style={{
                    transform: `rotate3d(1,0,0, 0deg)`
                }}
            >
                <div className="Aperture-bladeContainer">
                    <div
                        className="Aperture-blade"
                        style={{
                            transform: `rotate3d(1,0,0, -10deg) rotate3d(0,0,1, -${value / 5}deg)`
                        }}
                    />
                </div>

                <div
                    className="Aperture-bladeContainer"
                    style={{
                        transform: 'rotate(60deg)'
                    }}
                >
                    <div
                        className="Aperture-blade"
                        style={{
                            transform: `rotate3d(1,0,0, -10deg) rotate3d(0,0,1, -${value / 5}deg)`
                        }}
                    />
                </div>

                <div
                    className="Aperture-bladeContainer"
                    style={{
                        transform: 'rotate(120deg)'
                    }}
                >
                    <div
                        className="Aperture-blade"
                        style={{
                            transform: `rotate3d(1,0,0, -10deg) rotate3d(0,0,1, -${value / 5}deg)`
                        }}
                    />
                </div>

                <div
                    className="Aperture-bladeContainer"
                    style={{
                        transform: 'rotate(180deg)'
                    }}
                >
                    <div
                        className="Aperture-blade"
                        style={{
                            transform: `rotate3d(1,0,0, -10deg) rotate3d(0,0,1, -${value / 5}deg)`
                        }}
                    />
                </div>

                <div
                    className="Aperture-bladeContainer"
                    style={{
                        transform: 'rotate(240deg)'
                    }}
                >
                    <div
                        className="Aperture-blade"
                        style={{
                            transform: `rotate3d(1,0,0, -10deg) rotate3d(0,0,1, -${value / 5}deg)`
                        }}
                    />
                </div>

                <div
                    className="Aperture-bladeContainer"
                    style={{
                        transform: 'rotate(300deg)'
                    }}
                >
                    <div
                        className="Aperture-blade"
                        style={{
                            transform: `rotate3d(1,0,0, -10deg) rotate3d(0,0,1, -${value / 5}deg)`
                        }}
                    />
                </div>
            </div>

            <div
                className="Aperture-ring"
                onMouseDown={(event) => {
                    const { x, y, width, height } = ref.current.getBoundingClientRect()
                    rotate(x + width / 2, y + height / 2, event)
                }}
            />
        </div>
    )
}
