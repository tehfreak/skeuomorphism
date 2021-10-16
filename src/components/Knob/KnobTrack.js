import React from 'react'
import { knobContext } from './Knob'
import './KnobTrack.css'

export default function KnobTrack(props) {
    const { children, base, stepMinor = 5, stepMajor = 45 } = props
    const { min, max, value } = React.useContext(knobContext)

    const ticks = React.useMemo(() => {
        const ticks = []

        for (let value = isFinite(min) ? min : 0; value < (isFinite(max) ? max : 360); value = value + stepMinor) {
            ticks.push({
                value,
                variant: value % stepMajor ? 'minor' : 'major'
            })
        }

        if (isFinite(min) && isFinite(max)) {
            ticks.push({
                value: max,
                variant: max % stepMajor ? 'minor' : 'major'
            })
        }

        return ticks
    }, [
        min,
        max,
        stepMinor,
        stepMajor,
    ])

    const snappedValue = React.useMemo(() => {
        if (!ticks.length) {
            return value
        }

        const isInfinite = !isFinite(min) || !isFinite(max)

        const angle = isInfinite
            ? ((value % 360) + 360) % 360
            : value

        let bestValue = ticks[0].value

        let bestDist = isInfinite
            ? Math.min(Math.abs(angle - bestValue), 360 - Math.abs(angle - bestValue))
            : Math.abs(angle - bestValue)

        ticks.forEach((tick) => {
            const diff = Math.abs(angle - tick.value)
            const dist = isInfinite ? Math.min(diff, 360 - diff) : diff

            if (dist < bestDist) {
                bestDist = dist
                bestValue = tick.value
            }
        })

        return bestValue
    }, [
        min,
        max,
        ticks,
        value,
    ])

    return (
        <div className="KnobTrack">
            {ticks.map((tick, i) => {
                let isActive = false

                if (isFinite(min) && isFinite(max)) {
                    if (base != null) {
                        if (snappedValue >= base && tick.value >= base && snappedValue >= tick.value) {
                            isActive = true
                        } else if (tick.value <= base && snappedValue <= tick.value) {
                            isActive = true
                        }
                    } else {
                        if (snappedValue >= tick.value) {
                            isActive = true
                        }
                    }
                } else {
                    if (snappedValue === tick.value) {
                        isActive = true
                    }
                }

                return (
                    <KnobTrackTick key={i} {...tick} isActive={isActive} />
                )
            })}

            <div style={{ position: 'relative' }}>
                {children}
            </div>
        </div>
    )
}

function KnobTrackTick(props) {
    const { value = 0, variant="minor", isActive } = props

    return (
        <div
            className={`KnobTrackTick${variant === 'major' ? ' KnobTrackTick_major' : ''}${isActive ? ' KnobTrackTick_active' : ''}`}
            style={{
                transform: `rotate(${value}deg)`,
            }}
        />
    )
}
