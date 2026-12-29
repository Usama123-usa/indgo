import React from 'react';

const FEATURES = [
    ['speed', 'Ultra-Fast Charging', '240kW+ DC Fast Chargers on Motorways M-2.'],
    ['solar_power', 'Green Energy Mix', 'Provide a hybrid solution according to the requirements of the client by reducing its dependency from grid.'],
    ['support_agent', '24/7 Local Support', 'Dedicated Urdu & English support centers in Lahore and Islamabad.'],
];

const Features = () => (
    <section className="section bg-background-light">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
                <h2 className="h2">Why Choose INDIGOST?</h2>
                <p className="lead mt-5">
                    Indigost is a complete clean-energy solutions company delivering end-to-end services across solar power, energy storage, EV charging, and electrical infrastructure. We don’t just install systems. We design, integrate, commission, and support them for long-term performance and reliability.
                </p>
                <ul className="mt-8 space-y-6">
                    {FEATURES.map(([icon, title, text]) => (
                        <li key={title} className="flex gap-4">
                            <span className="icon-tile"><span className="material-symbols-outlined" aria-hidden="true">{icon}</span></span>
                            <div>
                                <h3 className="h3">{title}</h3>
                                <p className="mt-1 text-sm leading-relaxed">{text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="card lg:!p-10">
                <h3 className="mb-6 text-2xl font-bold">Our Impact</h3>
                <div className="grid grid-cols-2 gap-4">
                    {[['50+', 'Cities Connected'], ['10k', 'Tons CO2 Saved']].map(([value, label]) => (
                        <div key={label} className="rounded-xl bg-background-light p-5">
                            <p className="font-display text-4xl font-bold text-primary">{value}</p>
                            <p className="mt-1 text-xs font-semibold uppercase tracking-wider">{label}</p>
                        </div>
                    ))}
                    <div className="col-span-2 rounded-xl bg-background-light p-5">
                        <div className="mb-3 flex items-center justify-between text-sm font-semibold text-navy">
                            <span>Customer Satisfaction</span>
                            <span className="text-secondary">4.9/5</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-gray-200"><div className="h-2 w-[98%] rounded-full bg-secondary" /></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default Features;
