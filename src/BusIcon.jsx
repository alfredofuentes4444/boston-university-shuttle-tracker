import L from 'leaflet'
import { renderToStaticMarkup } from 'react-dom/server'
import './assets/html-css-templates/buses-icon.css'

function BusIcon({ heading, color }) {
    return (
        <div className="icon-wrapper">
            {/* We rotate only this layer, so the bus image stays upright */}
            <div className="icon-layer-arrow" style={{ transform: `rotate(${heading}deg)` }}>
                <div className="icon-arrow-tip"></div>
            </div>

            <div className="icon-layer1">
                <div className="icon-layer-route-color" style={{ backgroundColor: color }}>
                    <div className="icon-layer-state"></div>
                </div>
            </div>
        </div>
    )
}

// We convert the component to an HTML string so Leaflet can use it
export function makeBusIcon(heading, color) {
    return L.divIcon({
        html: renderToStaticMarkup(<BusIcon heading={heading} color={color} />),
        className: '',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
    })
}