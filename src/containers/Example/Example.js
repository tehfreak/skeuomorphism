import React from 'react'
import Knob from '../../components/Knob/Knob'
import KnobTorso from '../../components/Knob/KnobTorso'
import KnobTrack from '../../components/Knob/KnobTrack'
import './Example.css'

export default function Example() {
    return (
        <div className="Example">
            <div className="Example-controls">
                <div className="Example-control" style={{ width: '32dvh' }}>
                    <Knob min={-135} max={135}>
                        <KnobTrack min={-135} max={135}>
                            <KnobTorso />
                        </KnobTrack>
                    </Knob>
                </div>

                <div className="Example-control">
                    <Knob>
                        <KnobTrack stepMinor={3} stepMajor={30}>
                            <KnobTorso />
                        </KnobTrack>
                    </Knob>
                </div>

                <div className="Example-control" style={{ width: '32dvh' }}>
                    <Knob min={-135} max={135}>
                        <KnobTrack base={0}>
                            <KnobTorso />
                        </KnobTrack>
                    </Knob>
                </div>
            </div>
        </div>
    )
}
