import React from 'react';
import { Link } from 'react-router-dom';

const services = [
    {
        title: 'Ultra-Fast EV Charging',
        text: '240kW DC fast chargers along the M-2 Motorway, open 24/7 for every EV standard.',
        image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&q=80',
        to: '/find-station',
    },
    {
        title: 'Industrial & Residential Solar + BESS',
        text: 'Full EPC from rooftop systems to multi-megawatt PV plants, paired with BESS battery storage, with net metering support.',
        image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&q=80',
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
        image: '/images/HSP_3427.webp',
        to: '/services',
    },
];

const ServicesShowcase = () => {
    return (
        <section className="relative py-20 lg:py-24 bg-deep-indigo text-white overflow-hidden">
            <div className="absolute -bottom-40 left-1/3 w-[500px] h-[300px] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/40 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
                <div className="flex flex-col gap-6">
                    <h2 className="text-4xl lg:text-5xl font-display font-bold leading-tight">
                        Clean energy solutions, built with expertise and care.
                    </h2>
                    <p className="text-indigo-200 text-base leading-relaxed max-w-md">
                        We design, integrate, commission and support solar, storage and EV charging systems, end to end, for long-term performance and reliability.
                    </p>
                    <Link
                        to="/contact"
                        className="inline-flex w-fit items-center gap-2 bg-accent hover:bg-secondary-bright text-white font-bold px-6 py-3 rounded-full transition-all shadow-lg shadow-accent/30 hover:-translate-y-0.5"
                    >
                        Get A Quote
                    </Link>

                    <div className="relative mt-2 rounded-3xl overflow-hidden h-[340px] lg:h-[400px] max-w-md">
                        <img
                            src="/images/HSP_3425.webp"
                            alt="BESS power control center installed by INDIGOST"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute left-5 bottom-5 bg-white text-deep-indigo rounded-2xl px-5 py-4 w-44 shadow-xl">
                            <p className="text-3xl font-display font-bold">4.9/5</p>
                            <p className="text-sm text-gray-500 mb-3">Satisfied</p>
                            <div className="w-full h-2 rounded-full bg-indigo-100">
                                <div className="h-2 rounded-full bg-accent w-[98%]" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-4">
                    {services.map((s) => (
                        <Link
                            key={s.title}
                            to={s.to}
                            className="group flex items-center gap-5 bg-background-light text-deep-indigo rounded-2xl p-3 pr-5 border-2 border-deep-indigo shadow-[0_6px_0_rgba(0,0,0,0.25)] hover:-translate-y-1 transition-transform"
                        >
                            <img
                                src={s.image}
                                alt={s.title}
                                loading="lazy"
                                decoding="async"
                                className="shrink-0 size-24 sm:size-28 rounded-xl object-cover"
                            />
                            <div className="flex-1 min-w-0">
                                <h3 className="font-display font-bold text-lg mb-1">{s.title}</h3>
                                <p className="text-sm text-gray-600 leading-snug">{s.text}</p>
                            </div>
                            <span className="shrink-0 size-10 rounded-full bg-deep-indigo text-white flex items-center justify-center group-hover:bg-accent transition-colors">
                                <span className="material-symbols-outlined text-[20px]">arrow_outward</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesShowcase;
