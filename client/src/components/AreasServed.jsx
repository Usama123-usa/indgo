import React from 'react';
import { Link } from 'react-router-dom';
import { CITIES } from '../seo/cities';

const AreasServed = () => (
    <section className="py-16 lg:py-20 bg-background-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-indigo mb-3">
                Solar, BESS &amp; EV Charging Across Pakistan
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto mb-10 text-sm md:text-base">
                Offices in Islamabad, Lahore and Bahawalpur, with delivered projects from Karachi to Islamabad. Find your city:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
                {CITIES.map((c) => (
                    <Link
                        key={c.slug}
                        to={`/solar-company-${c.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-5 py-2.5 text-sm font-semibold text-deep-indigo shadow-sm transition-colors hover:border-primary hover:text-primary"
                    >
                        <span className="material-symbols-outlined text-[18px] text-accent">location_on</span>
                        {c.name}
                    </Link>
                ))}
            </div>
        </div>
    </section>
);

export default AreasServed;
