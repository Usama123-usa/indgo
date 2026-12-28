import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import Seo from '../seo/Seo';
import FaqList from '../components/FaqList';
import { getCity, CITIES } from '../seo/cities';
import { PHONE_DISPLAY, EMAIL } from '../seo/config';
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from '../seo/schemas';

const SERVICES = [
    ['solar_power', 'Industrial & commercial solar', 'Solar PV plants for factories, hospitals, warehouses and institutions.'],
    ['battery_charging_full', 'Battery energy storage (BESS)', 'Huawei battery storage integrated with solar for backup and peak shaving.'],
    ['ev_station', 'EV charging stations', '240kW DC ultra-fast charging, installed and commissioned.'],
    ['engineering', 'Full EPC delivery', 'Design, procurement, installation, testing, commissioning, and O&M.'],
];

const CityPage = ({ slug: slugProp }) => {
    const params = useParams();
    const city = getCity(slugProp || params.city);

    if (!city) {
        return <Navigate to="/" replace />;
    }

    const path = `/solar-company-${city.slug}`;
    const title = `Solar, BESS & EV Charging in ${city.name} | INDIGOST Group`;
    const description = `INDIGOST Group designs and builds solar PV plants, BESS (battery energy storage) and EV charging in ${city.name}, ${city.region}. View our projects and get a free quote.`;
    const faqs = city.faqs.some((f) => /BESS|battery/i.test(f.q))
        ? city.faqs
        : [...city.faqs, { q: `Does INDIGOST install BESS (battery storage) in ${city.name}?`, a: `Yes. INDIGOST designs solar + BESS systems with Huawei LUNA2000 batteries for customers across Pakistan, including ${city.name}. Contact the team to size storage for your load and outage pattern.` }];
    const nearCities = city.near.map((s) => CITIES.find((c) => c.slug === s)).filter(Boolean);

    return (
        <div className="bg-background-light font-display text-text-main antialiased">
            <Seo
                title={title}
                description={description}
                path={path}
                schema={[
                    webPageSchema({ name: title, description, path }),
                    serviceSchema({ name: `Solar, BESS and EV charging in ${city.name}`, description, path, cityName: city.name }),
                    breadcrumbSchema([
                        { name: 'Home', path: '/' },
                        { name: 'Services', path: '/services' },
                        { name: city.name, path },
                    ]),
                    faqSchema(faqs),
                ]}
            />

            <section className="bg-deep-indigo text-white py-16 lg:py-24">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-indigo-200">
                        <Link to="/" className="hover:text-white">Home</Link> <span aria-hidden="true">/</span>{' '}
                        <Link to="/services" className="hover:text-white">Services</Link> <span aria-hidden="true">/</span>{' '}
                        <span className="text-white">{city.name}</span>
                    </nav>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">{city.headline}</h1>
                    <p className="text-lg text-indigo-100 leading-relaxed max-w-3xl">{city.intro}</p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link to="/contact" className="rounded-full bg-accent px-7 py-3 font-bold text-white transition-transform hover:scale-105">
                            Get a free quote
                        </Link>
                        <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`} className="rounded-full border border-white/30 px-7 py-3 font-bold text-white hover:bg-white/10">
                            Call {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>

            <section className="py-10 bg-white border-b border-indigo-50">
                <dl className="max-w-5xl mx-auto px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    {[['Province', city.region], ['Local utility', city.utility], ['Office', city.office.replace(/^Our (nearest |\w+ )?offices? (is|are) (at|in) /i, '').replace(/\.$/, '')], ['Typical scope', 'Solar, BESS, EV charging']].map(([k, v]) => (
                        <div key={k}>
                            <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">{k}</dt>
                            <dd className="mt-1 text-sm font-semibold text-deep-indigo">{v}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="py-16 lg:py-20">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-deep-indigo mb-8">What we build in {city.name}</h2>
                    <div className="grid sm:grid-cols-2 gap-5">
                        {SERVICES.map(([icon, name, text]) => (
                            <div key={name} className="rounded-2xl border border-indigo-100 bg-white p-6">
                                <span className="material-symbols-outlined text-primary mb-3 block">{icon}</span>
                                <h3 className="font-bold text-deep-indigo mb-1">{name}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-16 lg:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-deep-indigo mb-3">
                        {city.served === 'on-request' ? `Relevant INDIGOST projects for ${city.name} customers` : `Our projects in and around ${city.name}`}
                    </h2>
                    <p className="text-gray-500 mb-8">{city.office} {city.extra}</p>
                    <ul className="space-y-4">
                        {city.projects.map((p) => (
                            <li key={p.name} className="rounded-2xl border border-indigo-100 bg-background-light/60 p-5">
                                <h3 className="font-bold text-deep-indigo">{p.name}</h3>
                                <p className="text-sm text-gray-500 mt-1">{p.detail}</p>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 text-sm">
                        <Link to="/projects" className="font-semibold text-primary hover:underline">See all INDIGOST projects →</Link>
                    </p>
                </div>
            </section>

            <FaqList items={faqs} heading={`${city.name} solar & EV questions`} />

            <section className="py-16 bg-background-light">
                <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-bold text-deep-indigo mb-3">Talk to the INDIGOST team</h2>
                    <p className="text-gray-500 mb-6">Call or WhatsApp {PHONE_DISPLAY}, or email {EMAIL}.</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {nearCities.map((c) => (
                            <Link key={c.slug} to={`/solar-company-${c.slug}`} className="rounded-full border border-indigo-100 bg-white px-5 py-2 text-sm font-semibold text-deep-indigo hover:border-primary hover:text-primary">
                                Solar in {c.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CityPage;
