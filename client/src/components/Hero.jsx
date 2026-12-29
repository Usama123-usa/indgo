import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const sliderData = [
    {
        badge: "Live: Pakistan's Fastest Charging Network",
        lines: ['Electrifying', "Pakistan's", 'Future Journey.'],
        p: "From Karachi to Khyber, INDIGOST is building the backbone of sustainable transportation. World-class EV charging, smart solar & BESS (battery storage) solutions tailored for the nation.",
        bg: '/images/projects/chakri-ev-bay-with-car.webp',
    },
    {
        badge: 'Solar: High-Efficiency Energy Solutions',
        lines: ['Harnessing', 'Solar Power', 'for Tomorrow.'],
        p: "Maximize your energy independence with INDIGOST's premium solar EPC services for industries, businesses, and modern homes.",
        bg: '/images/projects/dera-allahyar-solar-array.webp',
    },
    {
        badge: 'BESS: Smart Energy Storage Systems',
        lines: ['Unlocking', 'Power Backup', 'with BESS.'],
        p: 'Advanced Battery Energy Storage Systems (BESS) designed to provide seamless backup and grid stability for mission-critical operations.',
        bg: '/images/projects/fdi-islamabad-bess-units.webp',
    },
];

const Hero = () => {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    // Only fetch a slide's image once it is about to be shown, so the first one loads fast.
    const [seen, setSeen] = useState(() => new Set([0]));

    useEffect(() => {
        if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        const t = setTimeout(() => setCurrent((i) => (i + 1) % sliderData.length), 7000);
        return () => clearTimeout(t);
    }, [current, paused]);

    useEffect(() => {
        setSeen((prev) => (prev.has(current) ? prev : new Set([...prev, current])));
        const next = (current + 1) % sliderData.length;
        const t = setTimeout(() => setSeen((prev) => (prev.has(next) ? prev : new Set([...prev, next]))), 2000);
        return () => clearTimeout(t);
    }, [current]);

    const slide = sliderData[current];

    return (
        <section className="relative isolate overflow-hidden bg-navy text-white">
            <div className="absolute inset-0 -z-20">
                {sliderData.map((data, i) => (
                    <div
                        key={data.bg}
                        className={`slide-fade ${i === current ? 'opacity-100' : 'opacity-0'}`}
                        style={seen.has(i) ? { backgroundImage: `url('${data.bg}')` } : undefined}
                    />
                ))}
            </div>
            <div className="absolute inset-0 -z-10 bg-navy/80 lg:bg-transparent lg:bg-gradient-to-r lg:from-navy lg:via-navy/85 lg:to-navy/30" />

            <div className="wrap grid gap-12 py-16 lg:min-h-[640px] lg:grid-cols-[1.25fr_1fr] lg:items-center lg:py-24">
                <div>
                    {/* Height is reserved so the buttons do not jump between slides. */}
                    <div className="min-h-[24rem] sm:min-h-[21rem] lg:min-h-[24rem]">
                        <span className="eyebrow !text-lime">{slide.badge}</span>
                        <h1 className="h1 !text-white lg:!text-6xl">
                            {slide.lines[0]} <br />
                            <span className="text-lime">{slide.lines[1]}</span> <br />
                            {slide.lines[2]}
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-relaxed text-indigo-50 lg:text-lg">{slide.p}</p>
                    </div>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <Link to="/find-station" className="btn btn-accent">
                            Find an EV Station
                            <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
                        </Link>
                        <Link to="/services" className="btn btn-on-dark">
                            Solar for Business
                            <span className="material-symbols-outlined" aria-hidden="true">solar_power</span>
                        </Link>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm font-medium text-indigo-100">
                        <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lime" aria-hidden="true">verified</span>Licensed by NEPRA</span>
                        <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lime" aria-hidden="true">engineering</span>IEC Certified</span>
                        <span className="ml-auto flex items-center">
                            {sliderData.map((d, i) => (
                                <button key={d.bg} type="button" aria-label={`Show slide ${i + 1}: ${d.lines.join(' ')}`} aria-current={i === current} onClick={() => { setCurrent(i); setPaused(true); }} className="flex size-8 items-center justify-center">
                                    <span className={`h-2 rounded-full transition-all ${i === current ? 'w-6 bg-lime' : 'w-2 bg-white/50'}`} />
                                </button>
                            ))}
                        </span>
                    </div>
                </div>

                <div className="hidden justify-self-end lg:block lg:w-full lg:max-w-sm">
                    <div className="card !p-7">
                        <div className="mb-6 flex items-start justify-between gap-4">
                            <div>
                                <h2 className="h3">Super Charger V3</h2>
                                <p className="mt-1 text-sm">Installed at Motorway M-2</p>
                            </div>
                            <span className="tag !bg-teal-50 !text-secondary">AVAILABLE</span>
                        </div>
                        <p className="font-display text-5xl font-bold text-navy">240 <span className="text-xl text-secondary">kW</span></p>
                        <p className="mt-3 flex items-center gap-2 text-sm"><span className="material-symbols-outlined text-primary" aria-hidden="true">timer</span>15 mins to 100%</p>
                        <div className="mt-6 flex items-center gap-4 border-t border-line pt-6">
                            <span className="icon-tile"><span className="material-symbols-outlined" aria-hidden="true">bolt</span></span>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider">Total Energy Delivered</p>
                                <p className="font-display text-2xl font-bold text-navy">4.2 GWh</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
