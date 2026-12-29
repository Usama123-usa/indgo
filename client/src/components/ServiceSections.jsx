import React from 'react';
import { Link } from 'react-router-dom';

const sections = [
    {
        tag: 'EV Charging',
        tagIcon: 'ev_station',
        heading: 'Ultra-Fast EV Charging',
        headingAccent: 'on Pakistan\'s Motorways',
        description: 'INDIGOST operates 240kW DC Fast Chargers along the M-2 Motorway, cutting charge times to under 20 minutes. Our stations are engineered for Pakistan\'s climate, available 24/7, and compatible with all modern electric vehicles.',
        bullets: [
            { icon: 'bolt', text: '240kW ultra-fast DC charging' },
            { icon: 'location_on', text: 'Sial, Kallar Kahar & Chakri Service Areas' },
            { icon: 'schedule', text: '24/7 operation, 365 days a year' },
            { icon: 'electric_car', text: 'Compatible with all EV standards' },
        ],
        cta: { label: 'Find a Station', to: '/find-station' },
        image: '/images/projects/kallar-kahar-charging-bays.webp',
        imageAlt: 'INDIGOST charging bays at Kallar Kahar service area',
        imageRight: true,
    },
    {
        tag: 'BESS Solutions',
        tagIcon: 'battery_charging_full',
        heading: 'Battery Energy Storage',
        headingAccent: 'Systems (BESS)',
        description: 'Our BESS installations store surplus solar energy and stabilise grid supply for hospitals, warehouses, and industrial sites across Pakistan. UNICEF-funded projects under our belt prove our capability at scale.',
        bullets: [
            { icon: 'battery_full', text: 'Multi-MWh storage capacity' },
            { icon: 'local_hospital', text: 'Powering DHQ hospitals & EPI warehouses' },
            { icon: 'hub', text: 'Seamless solar + grid integration' },
            { icon: 'verified', text: 'UNICEF-certified project execution' },
        ],
        cta: { label: 'View Projects', to: '/projects' },
        image: '/images/projects/fdi-islamabad-bess-units.webp',
        imageAlt: 'INDIGOST battery energy storage units at FDI Islamabad',
        imageRight: false,
    },
    {
        tag: 'Solar Energy',
        tagIcon: 'solar_power',
        heading: 'Industrial & Residential',
        headingAccent: 'Solar & BESS Solutions',
        description: 'From rooftop home systems to multi-megawatt industrial PV plants, INDIGOST delivers full EPC (engineering, procurement, and construction) with net metering support and long-term O&M contracts across all of Pakistan.',
        bullets: [
            { icon: 'home', text: 'Rooftop & industrial solar with BESS backup' },
            { icon: 'factory', text: 'Industrial PV plants up to 2.3 MWp+' },
            { icon: 'engineering', text: 'Full EPC model: design to commissioning' },
            { icon: 'build', text: 'Operation & maintenance contracts' },
        ],
        cta: { label: 'Our Services', to: '/services' },
        image: '/images/projects/dera-murad-solar-panels.webp',
        imageAlt: 'INDIGOST solar panel array at DHQ Dera Murad',
        imageRight: true,
    },
];

const ServiceSections = () => (
    <>
        {sections.map((section, idx) => (
            <section key={section.tag} className={`section ${idx % 2 ? 'bg-background-light' : 'bg-white'}`}>
                <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <span className="eyebrow">{section.tag}</span>
                        <h2 className="h2">{section.heading} {section.headingAccent}</h2>
                        <p className="lead mt-5">{section.description}</p>
                        <ul className="mt-6 space-y-3">
                            {section.bullets.map((b) => (
                                <li key={b.text} className="flex items-center gap-3 font-medium text-text-main">
                                    <span className="material-symbols-outlined text-[22px] text-secondary" aria-hidden="true">{b.icon}</span>
                                    {b.text}
                                </li>
                            ))}
                        </ul>
                        <Link to={section.cta.to} className="btn btn-primary mt-8 w-full sm:w-auto">
                            {section.cta.label}
                            <span className="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                        </Link>
                    </div>
                    <img
                        src={section.image}
                        alt={section.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className={`aspect-[4/3] w-full rounded-2xl object-cover ${section.imageRight ? '' : 'lg:order-first'}`}
                    />
                </div>
            </section>
        ))}
    </>
);

export default ServiceSections;
