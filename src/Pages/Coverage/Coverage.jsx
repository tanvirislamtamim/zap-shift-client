import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon issues in React Leaflet
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const Coverage = () => {
    // Tomar deya JSON data
    const locations = [
        { "region": "Dhaka", "district": "Dhaka", "city": "Dhaka", "covered_area": ["Uttara", "Dhanmondi", "Mirpur", "Mohammadpur"], "longitude": 90.4125, "latitude": 23.8103 },
        { "region": "Dhaka", "district": "Faridpur", "city": "Faridpur", "covered_area": ["Goalanda", "Boalmari", "Bhanga"], "longitude": 89.8333, "latitude": 23.6 },
        { "region": "Dhaka", "district": "Gazipur", "city": "Gazipur", "covered_area": ["Tongi", "Kaliakair", "Sreepur"], "longitude": 90.4203, "latitude": 23.9999 },
        { "region": "Dhaka", "district": "Gopalganj", "city": "Gopalganj", "covered_area": ["Tungipara", "Kotalipara", "Kashiani"], "longitude": 89.8266, "latitude": 23.0052 },
        { "region": "Dhaka", "district": "Kishoreganj", "city": "Kishoreganj", "covered_area": ["Bajitpur", "Kuliarchar", "Pakundia"], "longitude": 90.7829, "latitude": 24.426 },
        { "region": "Dhaka", "district": "Madaripur", "city": "Madaripur", "covered_area": ["Rajoir", "Kalkini", "Shibchar"], "longitude": 90.2, "latitude": 23.17 },
        { "region": "Dhaka", "district": "Manikganj", "city": "Manikganj", "covered_area": ["Saturia", "Shivalaya", "Ghior"], "longitude": 89.9767, "latitude": 23.8617 },
        { "region": "Dhaka", "district": "Munshiganj", "city": "Munshiganj", "covered_area": ["Sreenagar", "Lohajang", "Sirajdikhan"], "longitude": 90.5305, "latitude": 23.55 },
        { "region": "Dhaka", "district": "Narayanganj", "city": "Narayanganj", "covered_area": ["Fatullah", "Siddhirganj", "Rupganj"], "longitude": 90.5, "latitude": 23.62 },
        { "region": "Dhaka", "district": "Narsingdi", "city": "Narsingdi", "covered_area": ["Palash", "Belabo", "Raipura"], "longitude": 90.7156, "latitude": 23.9226 },
        { "region": "Dhaka", "district": "Rajbari", "city": "Rajbari", "covered_area": ["Pangsha", "Kalukhali", "Baliakandi"], "longitude": 89.65, "latitude": 23.7576 },
        { "region": "Dhaka", "district": "Shariatpur", "city": "Shariatpur", "covered_area": ["Zajira", "Naria", "Gosairhat"], "longitude": 90.4308, "latitude": 23.22 },
        { "region": "Dhaka", "district": "Tangail", "city": "Tangail", "covered_area": ["Delduar", "Ghatail", "Kalihati"], "longitude": 89.92, "latitude": 24.25 },
        { "region": "Chattogram", "district": "Chattogram", "city": "Chattogram", "covered_area": ["Pahartali", "Kotwali", "Halishahar", "Panchlaish"], "longitude": 91.8123, "latitude": 22.3569 },
        { "region": "Chattogram", "district": "Cox's Bazar", "city": "Cox's Bazar", "covered_area": ["Teknaf", "Ukhia", "Chakaria"], "longitude": 92.0165, "latitude": 21.4272 },
        { "region": "Sylhet", "district": "Sylhet", "city": "Sylhet", "covered_area": ["Zindabazar", "Ambarkhana", "South Surma"], "longitude": 91.8662, "latitude": 24.8949 },
        { "region": "Khulna", "district": "Khulna", "city": "Khulna", "covered_area": ["Sonadanga", "Khalishpur", "Daulatpur"], "longitude": 89.5672, "latitude": 22.8456 },
        { "region": "Rajshahi", "district": "Rajshahi", "city": "Rajshahi", "covered_area": ["Boalia", "Rajpara", "Motihar"], "longitude": 88.6087, "latitude": 24.3745 },
        { "region": "Barisal", "district": "Barisal", "city": "Barisal", "covered_area": ["Band Road", "Rupatali", "Nathullabad"], "longitude": 90.3667, "latitude": 22.7 },
        { "region": "Mymensingh", "district": "Mymensingh", "city": "Mymensingh", "covered_area": ["Trishal", "Muktagachha", "Bhaluka"], "longitude": 90.3987, "latitude": 24.7539 },
        { "region": "Rangpur", "district": "Rangpur", "city": "Rangpur", "covered_area": ["Jahaj Company", "Lalbagh"], "longitude": 89.2752, "latitude": 25.746 }
        // ... (Baki shob data ekhabe add koro)
    ];

    return (
        <div className="p-4 md:p-8 bg-white min-h-screen">
            <h1 className="text-3xl md:text-5xl font-extrabold text-black mb-8 text-center">
                We are available in 64 districts
            </h1>

            {/* Map Container */}
            <div className="border-4 border-gray-100 rounded-3xl shadow-2xl overflow-hidden bg-white">
                <div className="p-4 bg-[#CAEB66] font-bold text-black flex justify-between items-center">
                    <span>Our Coverage Map</span>
                    <span className="text-sm opacity-70">Click on markers to see details</span>
                </div>

                <div style={{ height: '600px', width: '100%' }}>
                    <MapContainer 
                        center={[23.8103, 90.4125]} 
                        zoom={7} 
                        scrollWheelZoom={true}
                        style={{ height: '100%', width: '100%' }}
                    >
                        {/* Map Theme (OpenStreetMap) */}
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        {/* Loop through locations and create markers */}
                        {locations.map((loc, index) => (
                            <Marker key={index} position={[loc.latitude, loc.longitude]}>
                                <Popup>
                                    <div className="p-1">
                                        <h3 className="text-lg font-bold text-gray-800">{loc.district}</h3>
                                        <p className="text-sm text-blue-600 font-semibold">{loc.region} Region</p>
                                        <div className="mt-2">
                                            <p className="text-xs font-bold text-gray-500 uppercase">Covered Areas:</p>
                                            <ul className="text-xs list-disc pl-4 mt-1">
                                                {loc.covered_area.map((area, i) => (
                                                    <li key={i}>{area}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <button className="mt-3 w-full bg-[#CAEB66] text-xs py-1 rounded font-bold">
                                            Active Service
                                        </button>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>
            </div>
            
            <p className="mt-6 text-center text-gray-500">
                We deliver almost all over Bangladesh with our specialized team.
            </p>
        </div>
    );
};

export default Coverage;