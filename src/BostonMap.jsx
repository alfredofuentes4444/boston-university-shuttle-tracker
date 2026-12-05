import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import { useState, useEffect } from 'react'
import 'leaflet/dist/leaflet.css'

// Adding imports to connect other scripts and files
import { getJsonData } from './BuTranslocApiFetcher.js'

function BostonMap() {
    // We initialize our state with an empty array!
    const [buses, setBuses] = useState([])
    
    // We retrieve and update our bus data
    async function updateBuses() {

        // We await for the API to respond back
        const data = await getJsonData()
        setBuses(data)
    }

    // We fetch the buses once when the component first loads
    useEffect(() => {updateBuses()}, [])

    // We log the data into the console so we can see it
    console.log(buses)

    // We create a marker grabbing Json data from the API
    const markers = buses.map(function (bus) {
        return (
            <Marker key={bus.VehicleID} position={[bus.Latitude, bus.Longitude]}>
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
        {/*We defined the Tilelayers so the PNG's can load on to our map*/}
        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png?key=cb1_5e2u_1_5cbb1812a566e67e80b47cb7"
        />
        
        {/*Display the markers on the map*/}
        {markers}
    </MapContainer>)
    }

export default BostonMap