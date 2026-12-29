import React from 'react';
import { Link } from 'react-router-dom';

const PILLARS = [
    ['map', 'Urban Densification', 'Deploying fast chargers every 5km in major metropolitan areas including Lahore, and Islamabad.'],
    ['add_road', 'Motorway Electrification', 'Complete coverage of M-Line motorways and M-2 Motorway with ultra-fast charging hubs.'],
    ['home_iot_device', 'Smart Home Integration', 'Bringing affordable 7kW AC chargers to Pakistani households integrated with existing solar setups.'],
];

const Vision = () => (
    <section className="section bg-navy text-white">
        <div className="wrap text-center">
            <span className="eyebrow !text-lime">Vision 2030</span>
            <h2 className="h2 !text-white">Connecting the Nation</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-indigo-100 lg:text-lg">
                Our vision creates a seamless electric corridor from the Arabian Sea to the Karakoram. No range anxiety, just pure driving pleasure.
            </p>
            <div className="mt-12 grid gap-6 text-left md:grid-cols-3">
                {PILLARS.map(([icon, title, text]) => (
                    <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                        <span className="material-symbols-outlined mb-4 !text-[32px] text-lime" aria-hidden="true">{icon}</span>
                        <h3 className="h3 !text-white">{title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-indigo-100">{text}</p>
                    </div>
                ))}
            </div>
            <Link to="/contact" className="btn btn-light mt-12">Join the Revolution</Link>
        </div>
    </section>
);

export default Vision;
