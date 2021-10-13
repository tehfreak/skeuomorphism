import React from 'react'
import './Example.css'
import CircularSlider from '../../components/CircularSlider/CircularSlider'
import Clock from '../../components/Clock/Clock'
import Aperture from '../../components/Aperture/Aperture'

export default function Example() {
    return (
        <div className="Example">
            <div className="Example-controls">
                <div className="Example-control">
                    <CircularSlider/>
                </div>

                <div className="Example-control">
                    <Clock/>
                </div>

                <div className="Example-control">
                    <Aperture/>
                </div>
            </div>
        </div>
    )
}
