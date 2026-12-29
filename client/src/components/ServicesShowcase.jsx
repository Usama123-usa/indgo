import React from 'react';
import { Link } from 'react-router-dom';

const services = [
    {
        title: 'Ultra-Fast EV Charging',
        text: '240kW DC fast chargers along the M-2 Motorway, open 24/7 for every EV standard.',
        image: '/images/projects/chakri-ev-chargers-row.webp',
        to: '/find-station',
    },
    {
        title: 'Industrial & Residential Solar + BESS',
        text: 'Full EPC from rooftop systems to multi-megawatt PV plants, paired with BESS battery storage, with net metering support.',
        image: '/images/projects/loralai-solar-array.webp',
        to: '/services',
    },
    {
        title: 'Battery Energy Storage (BESS)',
        text: 'Multi-MWh storage for hospitals, warehouses and industrial sites, including UNICEF-funded projects.',
        image: '/images/HSP_3426.webp',
        to: '/projects',
    },
    {
        title: 'Smart Home Charging',
        text: 'Affordable 7kW AC chargers for households, integrated with your existing solar setup.',
        image: '/images/projects/kallar-kahar-charger-closeup.webp',
        to: '/services',
    },
];

const ServicesShowcase = () => (
    <section className="section bg-navy text-white">
        <div className="wrap">
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                    <h2 className="h2 !text-white">Clean energy solutions, built with expertise and care.</h2>
                    <p className="mt-4 leading-relaxed text-indigo-100">
                        We design, integrate, commission and support solar, storage and EV charging systems, end to end, for long-term performance and reliability.
                    </p>
                </div>
                <Link to="/contact" className="btn btn-accent shrink-0">Get A Quote</Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {services.map((s) => (
                    <Link key={s.title} to={s.to} className="card group flex flex-col overflow-hidden !p-0">
                        <img src={s.image} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                        <div className="flex flex-1 flex-col p-5">
                            <h3 className="h3">{s.title}</h3>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-text-sub">{s.text}</p>
                            <span className="material-symbols-outlined mt-4 text-primary transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);

export default ServicesShowcase;
