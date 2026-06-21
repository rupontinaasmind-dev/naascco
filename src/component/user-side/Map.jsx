import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Map() {
    return (
        <section className="bg-[#F9FAFB] pb-16 md:pb-24">
            <div>
                <div className="w-full relative h-[450px] md:h-[600px] overflow-hidden border border-gray-200 shadow-sm bg-gray-100">
                    <MapContainer center={[19.42938885, -99.16275725]} zoom={14} scrollWheelZoom={false} zoomControl={false} attributionControl={false} style={{ height: '100%', width: '100%', zIndex: 1 }}>
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <ZoomControl position="bottomright" zoomInText="+" zoomOutText="-" />
                        <Marker position={[19.42938885, -99.16275725]}>
                            <Popup>
                                Bashundhara City, Dhaka
                            </Popup>
                        </Marker>
                    </MapContainer>


                    {/* Custom Search Overlay to match picture */}
                    <div className="absolute top-5 left-5 md:top-6 md:left-6 w-[90%] max-w-[340px] bg-white rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.08)] flex items-center px-4 py-3 z-10">
                        <input
                            type="text"
                            placeholder="Search google maps"
                            className="w-full outline-none text-[14px] text-[#4B5563] bg-transparent font-medium"
                        />
                        <button type="button" className="text-gray-500 hover:text-gray-700 transition-colors pl-2">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section >
    );
}