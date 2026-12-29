import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { breadcrumbSchema, serviceSchema } from '../seo/schemas';

const SERVICES = [
    ["ev_station", "EV Installation", "Certified installation of residential and commercial EV chargers compatible with all major imported and local EV models.", "/find-station"],
    ["solar_power", "Solar Integration", "Seamless integration of solar PV systems with hybrid inverters and battery backup for uninterrupted power supply.", "/projects"],
    ["handyman", "Smart Maintenance", "24/7 remote monitoring and rapid response on-site maintenance across major cities in Pakistan.", "/contact"],
];

const SUPPORT = [
    ["support_agent", "Dedicated Helpdesk", "Our Urdu and English speaking support team is available around the clock to assist with operational inquiries, billing support, or emergency system shutdowns."],
    ["engineering", "On-site Troubleshooting", "We dispatch certified technicians to your location within 24 hours in metro areas to diagnose and resolve hardware issues directly."],
    ["cloud_sync", "Remote Updates", "We monitor your system health remotely, pushing firmware updates to ensure compatibility with new EV models arriving in the Pakistani market."],
    ["school", "Staff Training", "Comprehensive on-site training for your staff to ensure they understand how to operate the charging stations and monitor solar outputs safely."],
];

const Services = () => {
    return (
        <div>
            <Seo
                title="Solar, BESS & EV Charging Services in Pakistan | INDIGOST"
                description="EV charging installation, industrial solar EPC, BESS (battery energy storage) and 24/7 maintenance across Pakistan, from Karachi to Islamabad."
                path="/services"
                schema={[serviceSchema({ name: 'Solar EPC, BESS and EV charging services', description: 'EV charging installation, industrial solar EPC, battery storage and maintenance across Pakistan', path: '/services' }), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }])]}
            />
            <PageHero
                eyebrow="Premium EV, Solar & BESS Solutions"
                title="Powering Pakistan's Green Revolution"
                text="Cutting-edge Electric Vehicle charging networks, Solar Energy and BESS (battery energy storage) infrastructure. We are building the sustainable backbone of Pakistan's future."
                image="/images/projects/loralai-solar-array.webp"
            >
                <button type="button" onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })} className="btn btn-accent">Explore Solutions</button>
                <Link to="/projects" className="btn btn-on-dark">View Projects</Link>
                <p className="flex items-center gap-3 sm:ml-4">
                    <span className="font-display text-2xl font-bold text-lime">99.2%</span>
                    <span className="text-sm text-indigo-100">Efficiency Rate</span>
                </p>
            </PageHero>

            <section className="section scroll-mt-16 bg-white" id="services">
                <div className="wrap">
                    <div className="mx-auto mb-12 max-w-2xl text-center">
                        <h2 className="h2">Complete Energy Lifecycle</h2>
                        <p className="mt-4">Expert services designed for the local climate and grid conditions, ensuring maximum reliability.</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3">
                        {SERVICES.map(([icon, title, text, to]) => (
                            <div key={title} className="card flex flex-col">
                                <span className="icon-tile mb-5"><span className="material-symbols-outlined" aria-hidden="true">{icon}</span></span>
                                <h3 className="h3">{title}</h3>
                                <p className="mt-2 flex-1 text-sm leading-relaxed">{text}</p>
                                <Link to={to} aria-label={`Learn more about ${title}`} className="mt-5 inline-flex items-center gap-1 py-1 text-sm font-semibold text-primary hover:underline">
                                    Learn More <span className="material-symbols-outlined !text-[18px]" aria-hidden="true">arrow_right_alt</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section bg-background-light">
                <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="h2">Nationwide Support You Can Trust</h2>
                        <p className="lead mt-5">Our technical support framework is designed for peace of mind. From Lahore to Karachi, we combine local expertise with advanced remote diagnostics.</p>
                        <a href="tel:+923009358751" className="card mt-8 flex items-center gap-4 hover:border-primary">
                            <span className="icon-tile"><span className="material-symbols-outlined" aria-hidden="true">headset_mic</span></span>
                            <span>
                                <span className="block text-sm font-semibold">24/7 Support Hotline</span>
                                <span className="block text-lg font-bold text-primary">+92 300 9358751</span>
                                <span className="block text-sm">Available Mon-Sat, 9am - 6pm PKT</span>
                            </span>
                        </a>
                    </div>
                    <div className="flex flex-col gap-3">
                        {SUPPORT.map(([icon, title, text], i) => (
                            <details key={title} className="group rounded-xl border border-line bg-white" open={i === 0}>
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5">
                                    <span className="flex items-center gap-3 font-semibold text-navy">
                                        <span className="material-symbols-outlined text-primary" aria-hidden="true">{icon}</span>{title}
                                    </span>
                                    <span className="material-symbols-outlined text-primary transition-transform group-open:rotate-180" aria-hidden="true">expand_more</span>
                                </summary>
                                <p className="px-5 pb-5 leading-relaxed">{text}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <CtaBand title="Ready to Switch to Green Energy?" text="Get a customized solar or EV charging plan for your business or home today. Our experts in Lahore are ready to assist.">
                <Link to="/contact" className="btn btn-accent">Contact Sales</Link>
            </CtaBand>
        </div>
    );
};

export default Services;
