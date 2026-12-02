import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import { useState } from 'react'
import 'leaflet/dist/leaflet.css'

// Adding imports to connect other scripts and files
import { getJsonData } from './BuTranslocApiFetcher.js'

function BostonMap() {
    // We initialize our state with an empty array!
    const [buses, setBuses] = useState([])
    
    // We retrieve and update our bus data
    async function updateBuses() {
        const data = await getJsonData()
        setBuses(data)
    }

    // We create the map!
    return (
    <MapContainer
        center={[42.3601, -71.0589]}
        zoom={12}
        style={{ height: '100vh', width: '100%' }}
    >
        {/*We defined the Tilelayers so the PNG's can load on to our map*/}
        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png?key=cb1_5e2u_1_5cbb1812a566e67e80b47cb7"
        />

    </MapContainer>)
    }

function getBusLocations() {
    // We retrieve the bus data from the BuTranslocApiFetcher.js
    const [buses, setBuses] = useState([])

    // We 
    async function updateBuses() {
        const data = await getJsonData()
        setBuses(data)
    }
}

export default BostonMap