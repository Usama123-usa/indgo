import React from 'react';
import { Link } from 'react-router-dom';

const PhotoCard = ({ src, alt, icon, title, text, overlay, iconBg, iconColor }) => (
    <div className="relative shrink-0 w-60 h-72 rounded-2xl overflow-hidden text-white">
        <img src={src} alt={alt} className="absolute inset-0 w-full h-full object-cover" />
        <div className={`absolute inset-0 ${overlay}`} />
        <div className="relative h-full p-6 flex flex-col justify-between">
            <span className={`size-12 rounded-full ${iconBg} flex items-center justify-center`}>
                <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
            </span>
            <div>
                <h4 className="font-bold mb-1">{title}</h4>
                <p className="text-sm text-white/85 leading-snug">{text}</p>
            </div>
        </div>
    </div>
);

const ImageTile = ({ src, alt }) => (
    <div className="shrink-0 w-60 h-72 rounded-2xl overflow-hidden">
        <img src={src} alt={alt} className="w-full h-full object-cover" />
    </div>
);

const Row = () => (
    <>
        <PhotoCard
            src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=70&auto=format&fit=crop"
            alt="Electric vehicle fast charging"
            icon="speed"
            title="Ultra-Fast Charging"
            text="240kW+ DC fast chargers along the M-2 Motorway."
            overlay="bg-gradient-to-t from-deep-indigo via-deep-indigo/70 to-deep-indigo/20"
            iconBg="bg-primary"
            iconColor="text-white"
        />
        <ImageTile src="/images/HSP_3428.webp" alt="High-voltage distribution installed by INDIGOST" />

        <div className="relative shrink-0 w-60 h-72 rounded-2xl overflow-hidden text-white">
            <img src="/images/HSP_3601.webp" alt="Site inspection of an INDIGOST project" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-indigo via-deep-indigo/70 to-deep-indigo/30" />
            <div className="relative h-full p-5 flex flex-col justify-between">
                <p className="font-display font-bold text-lg leading-snug text-emerald-300">
                    Shaped with Vision. Designed to Connect.
                </p>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                            {['aleem', 'azher', 'hammad'].map((n) => (
                                <img key={n} src={`/images/${n}.webp`} alt="" className="size-8 rounded-full object-cover object-top border-2 border-deep-indigo" />
                            ))}
                        </div>
                        <div>
                            <p className="text-sm font-bold leading-none">50+</p>
                            <p className="text-[10px] text-indigo-200">Cities</p>
                        </div>
                    </div>
                    <Link to="/projects" aria-label="View projects" className="size-9 rounded-full bg-accent flex items-center justify-center hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                    </Link>
                </div>
            </div>
        </div>

        <PhotoCard
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=500&q=70&auto=format&fit=crop"
            alt="Solar panels generating clean energy"
            icon="solar_power"
            title="Green Energy Mix"
            text="Hybrid solutions that cut grid dependence."
            overlay="bg-gradient-to-t from-accent via-accent/70 to-accent/20"
            iconBg="bg-deep-indigo"
            iconColor="text-emerald-300"
        />

        <PhotoCard
            src="https://images.unsplash.com/photo-1594818379496-da1e345b0ded?w=500&q=70&auto=format&fit=crop"
            alt="INDIGOST engineers on site"
            icon="support_agent"
            title="24/7 Local Support"
            text="Urdu and English support from Lahore and Islamabad."
            overlay="bg-gradient-to-t from-deep-indigo via-deep-indigo/75 to-deep-indigo/25"
            iconBg="bg-white/90"
            iconColor="text-primary"
        />
        <ImageTile src="/images/HSP_3427.webp" alt="BESS solar integration assembly" />
    </>
);

const DifferenceRow = () => {
    return (
        <section className="py-20 lg:py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-12">
                <h2 className="text-4xl font-display font-bold text-deep-indigo mb-4">
                    What Makes Us Different for You.
                </h2>
                <p className="text-gray-500 max-w-md mx-auto text-sm">
                    Our expert engineers, project managers and support teams bring experience to every project.
                </p>
            </div>

            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                <div className="flex shrink-0 gap-5 pr-5">
                    <Row />
                </div>
                <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
                    <Row />
                </div>
            </div>
        </section>
    );
};

export default DifferenceRow;
