import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import { webPageSchema, breadcrumbSchema } from '../seo/schemas';

const products = [
    {
        id: 1,
        category: 'ev',
        title: 'EV Charging Stations',
        subtitle: 'Focus Product',
        description: 'Ultra-fast, intelligent charging infrastructure tailored for Pakistan\'s grid. Compatible with all modern EVs, featuring smart load balancing and app connectivity.',
        image: '/images/projects/chakri-ev-chargers-row.webp',
        modalTitle: 'EV Charging Stations',
        modalDesc: 'Our EV charging stations are engineered specifically for Pakistan\'s environment and grid, utilizing ultra-fast charging technology to minimize downtime. Compatible with all modern EVs, they feature smart app connectivity, IP65 protection, and intelligent load balancing. We are dedicated to accelerating the adoption of green mobility across Pakistan.',
        isFeatured: true,
        badges: [
            { icon: 'bolt', text: 'Fast Charge' },
            { icon: 'wifi', text: 'Smart App' },
            { icon: 'shield', text: 'IP65 Rated' }
        ]
    },
    {
        id: 2,
        category: 'ev',
        title: 'EV Batteries',
        description: 'Long-range, high-density modular battery packs designed for performance and longevity.',
        image: '/images/bess-storage.webp',
        modalTitle: 'EV Batteries',
        modalDesc: 'INDIGOST Group presents advanced Lithium-ion battery packs featuring high-density modular designs for extended life and superior range. Rigorously tested for Pakistan\'s high-temperature climate, we ensure uncompromised performance and safety. Our advanced cooling and Battery Management Systems (BMS) set a new market standard.',
        badge: { icon: 'battery_full', text: 'High Capacity' }
    },
    {
        id: 3,
        category: 'solar',
        title: 'ESS Solutions',
        description: 'Advanced Energy Storage Systems for optimizing power usage and industrial stability.',
        image: '/images/projects/loralai-bess-cabinet.webp',
        modalTitle: 'ESS Solutions',
        modalDesc: 'Energy Storage Systems (ESS) are essential for modern industrial efficiency. Our solutions capture excess energy for use during peak hours or outages, significantly reducing costs and ensuring system stability. Features include advanced inverter integration and comprehensive monitoring software.',
        badge: { icon: 'factory', text: 'Industrial' }
    },
    {
        id: 4,
        category: 'solar',
        title: 'BESS',
        description: 'Grid-scale Battery Energy Storage Systems for large scale deployments.',
        image: '/images/projects/fdi-islamabad-bess-units.webp',
        modalTitle: 'BESS',
        modalDesc: 'Our Grid-scale Battery Energy Storage Systems (BESS) offer superior large-scale energy management, balancing renewable sources like Solar and Wind with the grid. Essential for maximizing solar utility at night, INDIGOST provides full-spectrum installation and technical support for these critical technologies.',
        badge: { icon: 'grid_view', text: 'Grid Scale' }
    },
    {
        id: 5,
        category: 'solar',
        title: 'Solar Installation',
        description: 'Professional roof and ground mounting services for residential & commercial arrays.',
        image: '/images/projects/dera-murad-solar-structure.webp',
        modalTitle: 'Solar Installation',
        modalDesc: 'We offer professional turnkey solar installation services. Our team manages every step, from initial site surveys to final mounting. We also provide full technical assistance for net-metering, enabling you to sell excess power back to the grid. We adhere to the highest quality standards, ensuring durability for years to come.',
        badge: { icon: 'solar_power', text: 'Turnkey' }
    },
    {
        id: 6,
        category: 'solar',
        title: 'Solar Designing',
        description: 'Custom blueprints and engineering planning for maximum efficiency and yield.',
        image: '/images/projects/dera-allahyar-solar-array.webp',
        modalTitle: 'Solar Designing',
        modalDesc: 'Superior solar systems rely on superior design. INDIGOST\'s engineering team develops custom blueprints optimized for shadow analysis and maximum sunlight exposure. Our specialized design software and expertise can boost system efficiency by 20-30%.',
        badge: { icon: 'architecture', text: 'Engineering' }
    },
    {
        id: 7,
        category: 'solar',
        title: 'Solar Washing',
        description: 'Automated and manual panel cleaning services to maintain peak output performance.',
        image: '/images/projects/loralai-solar-panels.webp',
        modalTitle: 'Solar Washing',
        modalDesc: 'Dust and dirt can significantly hamper solar performance. Our solar washing service utilizes safe, automated, and manual techniques to clean panel surfaces without damaging the glass, ensuring optimal sunlight absorption. Regular maintenance guarantees your system operates at peak production.',
        badge: { icon: 'cleaning_services', text: 'Maintenance' }
    },
    {
        id: 8,
        category: 'solar',
        title: 'Solar Implementation',
        description: 'End-to-end execution of solar projects from permits to power-on.',
        image: '/images/projects/manga-mandi-inverter-canopy.webp',
        modalTitle: 'Solar Implementation',
        modalDesc: 'We turn plans into reality. INDIGOST offers comprehensive project management, covering permitting, equipment sourcing, and technical execution. We are committed to delivering projects on time and within budget.',
        badge: { icon: 'engineering', text: 'Full Scale' }
    },
    {
        id: 9,
        category: 'solar',
        title: 'Electrical DB Panels',
        description: 'Smart distribution boards ensuring safety and intelligent routing.',
        image: '/images/projects/fdi-islamabad-lt-panel.webp',
        modalTitle: 'Electrical DB Panels',
        modalDesc: 'Our Electrical Distribution Boards (DB) represent the pinnacle of safety and smart power routing. These panels intelligently manage solar and grid inputs, featuring integrated voltage protection and circuit breakers to safeguard your equipment. Every panel is manufactured to rigorous industry-grade standards.',
        badge: { icon: 'settings_input_component', text: 'Infrastructure' }
    }
];

const Products = () => {
    const [filter, setFilter] = useState('all');
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        if (!selectedProduct) return undefined;
        const onKey = (e) => e.key === 'Escape' && setSelectedProduct(null);
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [selectedProduct]);

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(product => product.category === filter);

    return (
        <div>
            <Seo
                title="EV Chargers, Solar & BESS Products in Pakistan | INDIGOST"
                description="Browse INDIGOST's EV charging stations, solar batteries, BESS (battery energy storage) solutions and industrial solar components for the Pakistan market."
                path="/products"
                schema={[webPageSchema({ name: 'Products', description: 'EV chargers, solar and BESS products', path: '/products' }), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }])]}
            />
            <PageHero
                eyebrow="Sustainable Future · Trusted in Pakistan"
                title="Premium Energy Solutions"
                text="Pioneering the future of mobility and energy in Pakistan. Discover our state-of-the-art EV Charging infrastructure and industrial solar solutions designed for maximum efficiency."
                image="/images/projects/kallar-kahar-charging-bays.webp"
            />

            <section className="section">
                <div className="wrap">
                    <div role="group" aria-label="Filter products" className="mb-10 flex flex-wrap gap-2">
                        {[['all', 'grid_view', 'All Products'], ['ev', 'ev_station', 'EV Solutions'], ['solar', 'sunny', 'Solar Energy']].map(([key, icon, label]) => (
                            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} className={`btn !min-h-[44px] !px-4 !py-2 ${filter === key ? 'btn-primary' : 'btn-outline'}`}>
                                <span className="material-symbols-outlined" aria-hidden="true">{icon}</span> {label}
                            </button>
                        ))}
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredProducts.map(product => {
                            const badges = product.badges || (product.badge ? [product.badge] : []);
                            return (
                                <article key={product.id} className="card flex flex-col overflow-hidden !p-0">
                                    <div className="relative">
                                        <img src={product.image} alt={product.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                                        {product.isFeatured && <span className="tag absolute left-3 top-3 !bg-navy !text-white">Top Seller in Pakistan</span>}
                                    </div>
                                    <div className="flex flex-1 flex-col p-6">
                                        <h2 className="h3">{product.title}</h2>
                                        <p className="mt-2 flex-1 text-sm leading-relaxed">{product.description}</p>
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {badges.map((b) => (
                                                <span key={b.text} className="tag"><span className="material-symbols-outlined !text-[16px]" aria-hidden="true">{b.icon}</span>{b.text}</span>
                                            ))}
                                        </div>
                                        <button type="button" onClick={() => setSelectedProduct(product)} aria-label={`View details: ${product.title}`} className="btn btn-outline mt-5">View Details</button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <CtaBand title="Ready to green your energy?" text="Contact our experts today for a custom consultation and detailed quote for your project in Pakistan.">
                <Link to="/contact" className="btn btn-accent">Get a Free Quote</Link>
            </CtaBand>

            {/* Modal */}
            {selectedProduct && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-navy/80 p-4" onClick={() => setSelectedProduct(null)}>
                    <div role="dialog" aria-modal="true" aria-labelledby="product-title" className="card relative max-h-[90vh] w-full max-w-xl overflow-y-auto !p-8" onClick={(e) => e.stopPropagation()}>
                        <button type="button" autoFocus onClick={() => setSelectedProduct(null)} aria-label="Close" className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-lg text-gray-600 hover:bg-indigo-50">
                            <span className="material-symbols-outlined" aria-hidden="true">close</span>
                        </button>
                        <h2 id="product-title" className="pr-10 text-2xl font-bold">{selectedProduct.modalTitle}</h2>
                        <p className="lead mt-4">{selectedProduct.modalDesc}</p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link to="/contact" className="btn btn-primary">Send an Inquiry</Link>
                            <button type="button" onClick={() => setSelectedProduct(null)} className="btn btn-outline">Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
