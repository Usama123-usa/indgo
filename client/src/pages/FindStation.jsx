import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import { webPageSchema, breadcrumbSchema } from '../seo/schemas';
import { url } from '../seo/config';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';

const stations = [
    {
        id: 1,
        name: "M-2 Motorway - Sial Rest Area",
        location: "M-2 Southbound/Northbound, Sial Service Area",
        city: "Sial",
        type: "DC Fast Charger",
        power: "240kW",
        status: "Available",
        lat: 32.0645,
        lng: 73.1687,
        googleMapsUrl: "https://www.google.com/maps/search/Sial+Service+Area+M2+Motorway/@32.0645,73.1687,15z"
    },
    {
        id: 2,
        name: "M-2 Motorway - Kallar Kahar Rest Area",
        location: "M-2 Southbound/Northbound, Kallar Kahar Service Area",
        city: "Kallar Kahar",
        type: "DC Fast Charger",
        power: "240kW",
        status: "Available",
        lat: 32.7719,
        lng: 72.7144,
        googleMapsUrl: "https://www.google.com/maps/search/Kallar+Kahar+Service+Area+M2+Motorway/@32.7719,72.7144,15z"
    },
    {
        id: 3,
        name: "M-2 Motorway - Chakri Rest Area",
        location: "M-2 Southbound/Northbound, Chakri Service Area",
        city: "Chakri",
        type: "DC Fast Charger",
        power: "240kW",
        status: "Available",
        lat: 33.2458,
        lng: 72.7844,
        googleMapsUrl: "https://www.google.com/maps/search/Chakri+Service+Area+M2+Motorway/@33.2458,72.7844,15z"
    }
];

const FindStation = () => {
    const [selectedStation, setSelectedStation] = useState(stations[0]);

    return (
        <div>
            <Seo
                title="EV Charging Stations on M-2 Motorway | 240kW Fast Chargers"
                description="Find INDIGOST 240kW DC ultra-fast EV chargers on the M-2 Motorway at Sial, Kallar Kahar and Chakri service areas, between Lahore and Islamabad. Part of INDIGOST's EV, solar and BESS solutions."
                path="/find-station"
                schema={[webPageSchema({ name: 'EV charging stations on the M-2 Motorway', description: 'INDIGOST 240kW DC fast chargers on the M-2 Motorway', path: '/find-station' }), { '@context': 'https://schema.org', '@type': 'ItemList', name: 'INDIGOST EV charging stations, M-2 Motorway', url: url('/find-station'), itemListElement: [['Sial Service Area', 32.0645, 73.1687], ['Kallar Kahar Service Area', 32.7719, 72.7144], ['Chakri Service Area', 33.2458, 72.7844]].map(([n, lat, lng], i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'ElectricVehicleChargingStation', name: 'INDIGOST EV Charging, ' + n + ', M-2 Motorway', description: '240kW DC fast charger at the ' + n + ' on the M-2 Motorway (operational)', url: url('/find-station'), brand: { '@type': 'Brand', name: 'INDIGOST' }, geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng }, address: { '@type': 'PostalAddress', streetAddress: n + ', M-2 Motorway', addressRegion: 'Punjab', addressCountry: 'PK' } } })) }, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Find a station', path: '/find-station' }])]}
            />
            <PageHero
                eyebrow="EV Charging"
                title="Find a Charging Station"
                text="Locate INDIGOST high-speed chargers along the M-2 Motorway. Powering your journey from Lahore to Islamabad with 240kW ultra-fast charging. INDIGOST also builds solar and BESS systems for businesses."
                image="/images/projects/chakri-ev-bay-with-car.webp"
            />

            {/* Main Content */}
            <section className="wrap py-12 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Station List */}
                    <div className="lg:col-span-1 flex flex-col gap-4">
                        <h2 className="mb-2 text-xl font-bold">Available Stations</h2>
                        {stations.map((station) => (
                            <button
                                type="button"
                                key={station.id}
                                aria-pressed={selectedStation.id === station.id}
                                onClick={() => setSelectedStation(station)}
                                className={`rounded-2xl border p-5 text-left transition-colors ${selectedStation.id === station.id
                                    ? 'bg-white border-primary ring-1 ring-primary'
                                    : 'bg-white border-line hover:border-primary'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-2 rounded-lg ${selectedStation.id === station.id ? 'bg-primary text-white' : 'bg-indigo-50 text-primary'}`}>
                                        <span className="material-symbols-outlined">ev_station</span>
                                    </div>
                                    <span className="text-xs font-bold px-2 py-1 rounded bg-green-100 text-green-700 uppercase">
                                        {station.status}
                                    </span>
                                </div>
                                <h4 className="font-bold text-deep-indigo mb-1">{station.name}</h4>
                                <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
                                    <span className="material-symbols-outlined text-sm">location_on</span>
                                    {station.location}
                                </p>
                                <div className="flex items-center gap-4 text-sm font-bold">
                                    <div className="flex items-center gap-1 text-primary">
                                        <span className="material-symbols-outlined text-sm">bolt</span>
                                        {station.power}
                                    </div>
                                    <div className="flex items-center gap-1 text-accent">
                                        <span className="material-symbols-outlined text-sm">electric_car</span>
                                        {station.type}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Map View */}
                    <div className="lg:col-span-2 flex flex-col gap-6">
                        <div className="card flex h-full flex-col gap-4 !p-4">
                            {/* Real Map Iframe */}
                            <iframe
                                title="Station Map"
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight="0"
                                marginWidth="0"
                                src={`https://maps.google.com/maps?q=${selectedStation.lat},${selectedStation.lng}&z=15&output=embed`}
                                className="min-h-[360px] flex-1 rounded-xl"
                            ></iframe>

                            {/* Overlay Info for Active Station */}
                            <div className="flex flex-col items-start justify-between gap-4 p-2 md:flex-row md:items-center">
                                <div>
                                    <h3 className="font-bold text-deep-indigo text-lg">{selectedStation.name}</h3>
                                    <p className="text-gray-500 text-sm">{selectedStation.location}</p>
                                </div>
                                <a
                                    href={selectedStation.googleMapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn btn-primary shrink-0"
                                >
                                    Open in Google Maps
                                    <span className="material-symbols-outlined">directions</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose INDIGOST Chargers Section */}
            <section className="section border-t border-line bg-white">
                <div className="wrap">
                    <div className="text-center mb-16">
                        <h2 className="h2 mb-4">Unmatched Power on the M-2</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Experience the highest standard of EV infrastructure in Pakistan with our 240kW ultra-fast charging technology.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="card">
                            <div className="icon-tile mb-5">
                                <span className="material-symbols-outlined">bolt</span>
                            </div>
                            <h3 className="h3 mb-2">240kW Ultra-Fast</h3>
                            <p className="text-sm leading-relaxed">Boost your range in minutes. Our chargers deliver up to 240kW of power, the fastest on the Lahore-Islamabad Motorway.</p>
                        </div>
                        <div className="card">
                            <div className="icon-tile mb-5">
                                <span className="material-symbols-outlined">settings_input_component</span>
                            </div>
                            <h3 className="h3 mb-2">Universal Compatibility</h3>
                            <p className="text-sm leading-relaxed">Equipped with standard CCS2 connectors, our stations support all major imported and local Electric Vehicles in Pakistan.</p>
                        </div>
                        <div className="card">
                            <div className="icon-tile mb-5">
                                <span className="material-symbols-outlined">thermostat</span>
                            </div>
                            <h3 className="h3 mb-2">Liquid-Cooled Tech</h3>
                            <p className="text-sm leading-relaxed">Advanced liquid-cooling ensures consistent high-power delivery even in the peak summer temperatures of Pakistan.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Support CTA */}
            <CtaBand title="Need On-Road Assistance?" text="Our technical support team is available 24/7 for any charging assistance on the Motorway.">
                <a href="tel:+923009358751" className="btn btn-light"><span className="material-symbols-outlined" aria-hidden="true">call</span>Technical Support</a>
                <Link to="/contact" className="btn btn-on-dark">Inquire for Fleet</Link>
            </CtaBand>
        </div>
    );
};

export default FindStation;
