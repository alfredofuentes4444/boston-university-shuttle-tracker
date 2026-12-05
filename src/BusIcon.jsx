import L from 'leaflet'
import { renderToStaticMarkup } from 'react-dom/server'
import './assets/html-css-templates/buses-icon.css'

function BusIcon({ heading, color, moving }) {
    return (
        <div className="icon-layer1">
            <div className="icon-layer-route-color" style={{ backgroundColor: color }}>
                {/* We only show the arrow while moving, and rotate just the arrow image */}
                {moving && (
                    <div className="icon-layer-state" style={{ transform: `rotate(${heading}deg)` }}></div>
                )}
            </div>
        </div>
    )
}

// We convert the component to an HTML string so Leaflet can use it
export function makeBusIcon(heading, color, moving) {
    return L.divIcon({
        html: renderToStaticMarkup(<BusIcon heading={heading} color={color} moving={moving} />),
        className: '',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
    })
}