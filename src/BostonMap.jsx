import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useState, useEffect } from 'react'
import 'leaflet/dist/leaflet.css'

// We import our other scripts and files
import { getJsonData } from './BuTranslocApiFetcher.js'
import { routeColors, defaultColor } from './routeColors.js'
import { makeBusIcon } from './BusIcon.jsx'

function BostonMap() {
    // We initialize our state with an empty array!
    const [buses, setBuses] = useState([])

    // We retrieve and update our bus data
    async function updateBuses() {
        // We wait for the API to respond
        const data = await getJsonData()
        setBuses(data)
    }

    // We fetch the buses once when the component first loads
    useEffect(() => { updateBuses() }, [])

    // We log the data so we can see it in the console
    console.log(buses)

    // We create one marker per bus, each with its own icon
    const markers = buses.map(function (bus) {
        return (
            <Marker
                key={bus.VehicleID}
                position={[bus.Latitude, bus.Longitude]}
                icon={makeBusIcon(bus.Heading, routeColors[bus.RouteID] ?? defaultColor, bus.GroundSpeed > 0)}
            >
                <Popup>{bus.Name}</Popup>
            </Marker>
        )
    })

    // We create and return the map!
    return (
        <MapContainer
            center={[42.3601, -71.0589]}
            zoom={12}
            style={{ height: '100vh', width: '100%' }}
        >
            {/* We define the TileLayer so the map images can load */}
            <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png?key=cb1_5e2u_1_5cbb1812a566e67e80b47cb7"
        />
            {/* We drop our markers onto the map */}
            {markers}
        </MapContainer>
    )
}

export default BostonMap