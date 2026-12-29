import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import PageHero from '../components/PageHero';
import { webPageSchema, breadcrumbSchema } from '../seo/schemas';

const TIMELINE = [
    ['2015', 'Establishment', 'Indigost Engineering started out in renewable energy with a focus on cutting-edge solar solutions.'],
    ['2018', 'EPC Specialization', 'Perfected end-to-end Engineering, Procurement, and Construction services for industrial and residential clients.'],
    ['2021', 'Nationwide Impact', 'Partnered with NGOs and institutions to solarize over 500+ factories across Pakistan.'],
    ['2024', 'Hybrid Revolution', 'Introducing hybrid solar + storage and driving industries toward complete carbon neutrality.'],
    ['2025', 'BESS Integration', 'Introduced Battery Energy Storage Systems (BESS) to provide seamless power backup and stability.'],
    ['2026', 'EV Revolution', 'Introducing next-gen EV charging stations to build the backbone of sustainable transportation.'],
];

const REASONS = [
    ['verified', 'Proven Track Record', 'Consistent quality and professional execution since our establishment in 2015.'],
    ['engineering', 'Expert Engineering', 'Our skilled engineers ensure every project is built to international quality standards.'],
    ['eco', 'Eco Stewardship', 'Dedicated to reducing carbon footprints and promoting environmental health.'],
];

const TEAM = [
    ['aleem', 'Muhammad Aleem', 'CEO & Founder', 'object-top'],
    ['hammad', 'Muhammad Hammad Rafique', 'Chief Operating Officer (COO)', 'object-top'],
    ['azher', 'Muhammad Azher Sardar', 'Chief Technical Officer (CTO)', 'object-center'],
];

const About = () => {
    return (
        <div>
            <Seo
                title="About INDIGOST | Solar, BESS & EV Charging Experts Pakistan"
                description="Established in 2015, INDIGOST Group is a Pakistani EPC company for solar energy, BESS (battery energy storage) and EV charging, with offices in Islamabad, Lahore and Bahawalpur."
                path="/about"
                schema={[webPageSchema({ name: 'About INDIGOST Group', description: 'About INDIGOST Group', path: '/about' }), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }])]}
            />
            <PageHero
                eyebrow="Pioneering Solar Since 2015"
                title="Lighting the Path to a Sustainable Future"
                text="Indigost Engineering is your partner in renewable transformation, delivering professional, reliable EV charging, solar and BESS (battery energy storage) solutions."
                image="/images/HSP_3601.webp"
            >
                <Link to="/projects" className="btn btn-accent">Our Local Impact</Link>
                <Link to="/media" className="btn btn-on-dark">
                    <span className="material-symbols-outlined" aria-hidden="true">photo_library</span> View Media
                </Link>
            </PageHero>

            <section className="section bg-white">
                <div className="wrap grid gap-6 md:grid-cols-2">
                    {[
                        ['Our Mission', 'Empowering communities through sustainable solar solutions that reduce carbon emissions and fossil fuel dependence.', '/images/projects/dera-murad-solar-panels.webp'],
                        ['Our Vision', 'A future where Pakistan is a hub of renewable energy adoption, leading the charge as pioneers of green transformation.', '/images/projects/chakri-ev-chargers-row.webp'],
                    ].map(([title, text, img]) => (
                        <div key={title} className="card overflow-hidden !p-0">
                            <img src={img} alt="" loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                            <div className="p-6 lg:p-8">
                                <h2 className="text-2xl font-bold">{title}</h2>
                                <p className="lead mt-3">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="section bg-background-light">
                <div className="wrap">
                    <div className="mb-12 max-w-2xl">
                        <h2 className="h2">Our Journey Since 2015</h2>
                        <p className="mt-3">A decade of trust and technical excellence in Pakistan's renewable sector.</p>
                    </div>
                    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {TIMELINE.map(([year, title, text]) => (
                            <li key={year} className="card">
                                <p className="font-display text-2xl font-bold text-secondary">{year}</p>
                                <h3 className="h3 mt-3">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed">{text}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="section bg-white">
                <div className="wrap">
                    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <h2 className="h2">Why Choose INDIGOST?</h2>
                            <p className="mt-3">Leading with quality and transparency since 2015.</p>
                        </div>
                        <Link to="/services" className="btn btn-outline">View Solutions</Link>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3">
                        {REASONS.map(([icon, title, text]) => (
                            <div key={title} className="card">
                                <span className="icon-tile mb-5"><span className="material-symbols-outlined" aria-hidden="true">{icon}</span></span>
                                <h3 className="h3">{title}</h3>
                                <p className="mt-2 text-sm leading-relaxed">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section bg-background-light">
                <div className="wrap">
                    <h2 className="h2 mb-10 text-center">Our Leadership</h2>
                    <ul className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
                        {TEAM.map(([file, name, role, pos]) => (
                            <li key={file} className="card flex flex-col items-center text-center">
                                <img src={`/images/${file}.webp`} alt={name} loading="lazy" decoding="async" className={`size-32 rounded-full object-cover ${pos}`} />
                                <h3 className="mt-5 text-base font-semibold">{name}</h3>
                                <p className="mt-1 text-sm font-medium text-secondary">{role}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default About;
