import React from 'react'
import ClockHand from './ClockHand'
import './Clock.css'

export default function Clock() {
    return (
        <div className="Clock">
            <ClockHand/>
            <ClockHand/>
            <ClockHand/>
        </div>
    )
}
