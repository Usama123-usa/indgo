import React, { useState } from 'react';
import Seo from '../seo/Seo';
import PageHero from '../components/PageHero';
import { webPageSchema, breadcrumbSchema } from '../seo/schemas';

const Media = () => {
    const [active, setActive] = useState(null);

    const mediaItems = [
        {
            id: 1,
            type: 'image',
            category: 'Events',
            title: 'Ultra-Fast EV Charging Inauguration',
            description: 'Invitation for the grand opening ceremony of our ultra-fast EV charging station at M-2 Motorway.',
            src: '/images/2.webp',
            location: 'M-2 Motorway Sial West'
        },
        {
            id: 2,
            type: 'image',
            category: 'Events',
            title: 'Clean Energy Mobility Milestone',
            description: 'Join us for a milestone event for sustainable and clean energy mobility in Pakistan.',
            src: '/images/5.webp',
            location: 'M-2 Motorway'
        },
        {
            id: 3,
            type: 'image',
            category: 'Events',
            title: 'Sustainable Future Celebration',
            description: 'Experience the future of EV charging with our Huawei collaboration.',
            src: '/images/6.webp',
            location: 'M-2 Motorway'
        },
        {
            id: 4,
            type: 'image',
            category: 'Infrastructure',
            title: 'BESS Power Control Center',
            description: 'A look at the robust high-voltage power control infrastructure of our Battery Energy Storage System (BESS).',
            src: '/images/HSP_3425.webp',
            location: ''
        },
        {
            id: 5,
            type: 'image',
            category: 'Infrastructure',
            title: 'Huawei BESS Inverter Array',
            description: 'State-of-the-art Huawei smart string inverters specifically designed for our Battery Energy Storage System efficiency.',
            src: '/images/HSP_3426.webp',
            location: ''
        },
        {
            id: 9,
            type: 'image',
            category: 'Infrastructure',
            title: 'BESS Solar Integration Assembly',
            description: 'View of the solar inverter assembly integrated with our Battery Energy Storage System for optimized power management.',
            src: '/images/HSP_3427.webp',
            location: ''
        },
        {
            id: 10,
            type: 'image',
            category: 'Infrastructure',
            title: 'High-Voltage Distribution',
            description: 'Internal view of the distribution cabinets for the EV power station.',
            src: '/images/HSP_3428.webp',
            location: ''
        },
        {
            id: 11,
            type: 'image',
            category: 'Infrastructure',
            title: 'Primary Power Bus',
            description: 'Secure power distribution hub for industrial-scale charging networks.',
            src: '/images/HSP_3429.webp',
            location: ''
        },
        {
            id: 12,
            type: 'image',
            category: 'Infrastructure',
            title: 'Presidential Site Inspection',
            description: 'The President visited our ultra-fast charging facility, recognizing it as a key milestone for sustainable mobility. We invite everyone to come and witness the future of green energy.',
            src: '/images/HSP_3601.webp',
            location: ''
        }
    ];

    const filteredItems = mediaItems;

    return (
        <div>
            <Seo
                title="Media & News | INDIGOST EV, Solar & BESS Updates"
                description="Photos and news from INDIGOST Group: EV charging inaugurations, solar and BESS site inspections and infrastructure milestones in Pakistan."
                path="/media"
                schema={[webPageSchema({ name: 'Media and news', description: 'INDIGOST media and news', path: '/media' }), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Media', path: '/media' }])]}
            />
            <PageHero
                eyebrow="Powering Pakistan"
                title="Green Energy for a Cleaner Future"
                text="Experience the future of sustainable mobility in Pakistan. Watch how our solar arrays power the next generation of EVs from Lahore to Karachi."
                image="/images/HSP_3425.webp"
            >
                <button type="button" onClick={() => document.getElementById('media-gallery').scrollIntoView({ behavior: 'smooth' })} className="btn btn-accent">
                    <span className="material-symbols-outlined" aria-hidden="true">grid_view</span>Explore Gallery
                </button>
            </PageHero>

            <section id="media-gallery" className="section scroll-mt-16">
                <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredItems.map(item => (
                        <article key={item.id} className="card flex flex-col overflow-hidden !p-0">
                            <button type="button" onClick={() => setActive(item)} aria-label={`Enlarge: ${item.title}`} className="block bg-indigo-50">
                                <img src={item.src} alt={item.title} loading="lazy" decoding="async" className={`w-full ${item.id <= 3 ? 'aspect-[2/3] object-contain' : 'aspect-[4/3] object-cover'}`} />
                            </button>
                            <div className="flex-1 p-5">
                                <div className="mb-3 flex flex-wrap gap-2">
                                    <span className="tag">{item.category}</span>
                                    {item.location && <span className="tag !bg-gray-100 !text-gray-700">{item.location}</span>}
                                </div>
                                <h2 className="h3">{item.title}</h2>
                                <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {active && (
                <div role="dialog" aria-modal="true" aria-label={active.title} className="fixed inset-0 z-[1000] flex items-center justify-center bg-navy/90 p-4" onClick={() => setActive(null)} onKeyDown={(e) => e.key === 'Escape' && setActive(null)}>
                    <button type="button" autoFocus onClick={() => setActive(null)} aria-label="Close" className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-lg bg-white text-navy">
                        <span className="material-symbols-outlined" aria-hidden="true">close</span>
                    </button>
                    <img src={active.src} alt={active.title} className="max-h-[85vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
                </div>
            )}
        </div>
    );
};

export default Media;
