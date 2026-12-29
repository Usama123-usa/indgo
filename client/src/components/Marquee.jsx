import React from 'react';

const PARTNERS = ['HUAWEI', 'JA SOLAR', 'JINKO SOLAR'];

const Marquee = () => (
    <section className="border-b border-line bg-white py-14">
        <div className="wrap text-center">
            <span className="eyebrow">Collaboration</span>
            <h2 className="h2">Powering Pakistan Together</h2>
            <p className="mx-auto mt-3 max-w-2xl">Strategic alliances with the nation's leading telecommunications and energy providers.</p>
            <ul className="mt-8 flex flex-wrap justify-center gap-4">
                {PARTNERS.map((name) => (
                    <li key={name} className="flex h-20 w-48 items-center justify-center rounded-xl border border-line bg-background-light font-display text-xl font-bold text-gray-700">{name}</li>
                ))}
            </ul>
        </div>
    </section>
);

export default Marquee;
