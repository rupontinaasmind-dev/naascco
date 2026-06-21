import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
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

const formInputs = [
    { id: 'name', label: 'Your Name', type: 'text', placeholder: 'Full name' },
    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'your@gmail.com' },
    { id: 'phone', label: 'Phone Number', type: 'text', placeholder: '01XXXXXXXXX' }
];

const subjectOptions = [
    "General Enquiry",
    "Support",
    "Billing"
];

const contactInfo = [
    { id: 'name', label: "Your Name", value: "Yeasin Arafat" },
    { id: 'email', label: "Email", value: "support@seiftcourier.pro" },
    { id: 'whatsapp', label: "WhatsApp", value: "+880 1800000" },
    { id: 'hours', label: "Hours", value: "Saturday-Thursday, 8 AM -9 PM" },
    { id: 'hq', label: "HQ", value: "Level 8, Bashundhara City, Panthpath, Dhaka 1215" }
];

export default function ContactForm() {
    return (
        <section className="bg-gray-50 py-16">
            <div className="main-container">
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">

                    {/* Left Form Card */}
                    <div className="lg:col-span-3 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Send us a message</h2>
                        <hr className="border-gray-200 mb-6" />

                        <form className="space-y-5">
                            {formInputs.map((input) => (
                                <div key={input.id}>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">{input.label}</label>
                                    <input type={input.type} placeholder={input.placeholder} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-800 placeholder-gray-400" />
                                </div>
                            ))}

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                                <div className="relative">
                                    <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm appearance-none bg-white text-gray-800">
                                        {subjectOptions.map((option, index) => (
                                            <option key={index} value={option}>{option}</option>
                                        ))}
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                                        <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                                <textarea rows="4" placeholder="Describe your question or request in details" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none text-gray-800 placeholder-gray-400"></textarea>
                            </div>

                            <button type="submit" className="w-full bg-[#084298] hover:bg-[#07367c] text-white font-medium py-3 px-4 rounded-xl transition-colors duration-300 mt-2">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Right Info Card */}
                    <div className="lg:col-span-3 bg-white p-8 rounded-xl shadow-sm border border-gray-100 h-fit">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Contact information</h2>
                        <hr className="border-gray-200 mb-6" />

                        <div className="">
                            {contactInfo.map((info) => (
                                <div key={info.id} className="flex gap-[30px] mb-[18px] contact-info">
                                    <span className=" w-[84px] text-sm font-semibold text-gray-500">{info.label}</span>
                                    <span className="text-sm text-gray-800 font-medium">{info.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 relative rounded-xl overflow-hidden h-[241px] border border-gray-200 shadow-inner">
                            <MapContainer center={[19.42938885, -99.16275725]} zoom={14} scrollWheelZoom={false} zoomControl={false} attributionControl={false} style={{ height: '100%', width: '100%', zIndex: 1 }}>
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={[19.42938885, -99.16275725]}>
                                    <Popup>
                                        Bashundhara City, Dhaka
                                    </Popup>
                                </Marker>
                            </MapContainer>
                            <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md text-xs font-bold text-gray-800 pointer-events-none" style={{ zIndex: 1000 }}>
                                Bashundhara City, Dhaka
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}


// add a perfect map so that iit can be view al the sides add a map get it! in the contact form