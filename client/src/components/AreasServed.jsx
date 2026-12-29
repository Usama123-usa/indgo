import React from 'react';
import { Link } from 'react-router-dom';
import { CITIES } from '../seo/cities';

const AreasServed = () => (
    <section className="section bg-background-light">
        <div className="wrap text-center">
            <h2 className="h2 mb-3">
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
                        className="inline-flex items-center gap-2 min-h-[44px] rounded-full border border-line bg-white px-5 py-2 text-sm font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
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
