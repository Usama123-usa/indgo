import React from 'react';
import { Link } from 'react-router-dom';

const ITEMS = [
    ['/images/projects/kallar-kahar-charger-and-cabinet.webp', 'INDIGOST fast charger and power cabinet at Kallar Kahar', 'Ultra-Fast Charging', '240kW+ DC fast chargers along the M-2 Motorway.'],
    ['/images/projects/dera-murad-solar-structure.webp', 'Elevated solar structure built by INDIGOST', 'Green Energy Mix', 'Hybrid solutions that cut grid dependence.'],
    ['/images/HSP_3601.webp', 'INDIGOST project team during a site inspection', '24/7 Local Support', 'Urdu and English support from Lahore and Islamabad.'],
];

const DifferenceRow = () => (
    <section className="section bg-white">
        <div className="wrap">
            <div className="mx-auto mb-12 max-w-2xl text-center">
                <h2 className="h2">What Makes Us Different for You.</h2>
                <p className="mt-4">Our expert engineers, project managers and support teams bring experience to every project.</p>
            </div>
            <ul className="grid gap-6 md:grid-cols-3">
                {ITEMS.map(([src, alt, title, text]) => (
                    <li key={title} className="card overflow-hidden !p-0">
                        <img src={src} alt={alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                        <div className="p-6">
                            <h3 className="h3">{title}</h3>
                            <p className="mt-2 text-sm leading-relaxed">{text}</p>
                        </div>
                    </li>
                ))}
            </ul>
            <div className="mt-10 flex flex-col items-center gap-4 text-center">
                <p className="font-display text-lg font-semibold text-navy">Shaped with Vision. Designed to Connect.</p>
                <p className="text-sm"><strong className="text-primary">50+</strong> Cities</p>
                <Link to="/projects" className="btn btn-outline">View projects</Link>
            </div>
        </div>
    </section>
);

export default DifferenceRow;
