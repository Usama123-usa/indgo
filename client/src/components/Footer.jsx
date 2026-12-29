import React from 'react';
import { Link } from 'react-router-dom';
import { CITIES } from '../seo/cities';

// TODO: replace each `url` with INDIGOST's real profile link.
const SOCIAL_LINKS = [
    {
        label: 'Instagram',
        url: 'https://www.instagram.com/indigostsolar/',
        path: 'M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
    },
    {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/company/indigostsolar',
        path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z',
    },
    {
        label: 'Facebook',
        url: 'https://www.facebook.com/indigostsolar/',
        path: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z',
    },
];

const Footer = () => {
    return (
        <footer className="border-t border-line bg-white pb-24 pt-16 lg:pb-8">
            <div className="wrap">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-3">
                            <img src="/images/logo-wordmark.webp" alt="INDIGOST" width="394" height="48" loading="lazy" decoding="async" className="h-6 w-auto" />
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Pioneering Pakistan's transition to sustainable energy. We empower businesses and individuals with smart EV and solar technologies.
                        </p>
                        <div className="flex gap-4">
                            {SOCIAL_LINKS.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`INDIGOST on ${s.label}`}
                                    className="size-10 rounded-full bg-indigo-50 hover:bg-primary text-primary hover:text-white flex items-center justify-center transition-colors duration-300"
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden="true">
                                        <path d={s.path} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h2 className="mb-5 text-sm font-semibold">Solutions</h2>
                        <ul className="space-y-1">
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/find-station">EV Charging Stations</Link></li>
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/services">Industrial Solar</Link></li>
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/products">Home Energy Storage</Link></li>
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/services">Fleet Management</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="mb-5 text-sm font-semibold">Company</h2>
                        <ul className="space-y-1">
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/">Home</Link></li>
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/about">About Us</Link></li>
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/projects">Projects in Pakistan</Link></li>
                            <li><Link className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to="/media">Press and Media</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="mb-5 text-sm font-semibold">Contact Us</h2>
                        <ul className="space-y-1">
                            <li>
                                <a href="tel:+923009358751" className="flex items-center gap-3 py-1 text-gray-600 hover:text-primary text-sm transition-colors group">
                                    <span className="shrink-0 size-8 rounded-lg bg-indigo-50 group-hover:bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-[18px]">call</span>
                                    </span>
                                    +92 300 9358751
                                </a>
                            </li>
                            <li>
                                <a href="https://wa.me/923009358751" className="flex items-center gap-3 py-1 text-gray-600 hover:text-secondary text-sm transition-colors group">
                                    <span className="shrink-0 size-8 rounded-lg bg-indigo-50 group-hover:bg-green-50 flex items-center justify-center text-primary group-hover:text-secondary">
                                        <span className="material-symbols-outlined text-[18px]">chat</span>
                                    </span>
                                    WhatsApp
                                </a>
                            </li>
                            <li>
                                <a href="mailto:info@indigostsolar.com" className="flex items-center gap-3 py-1 text-gray-600 hover:text-primary text-sm transition-colors group">
                                    <span className="shrink-0 size-8 rounded-lg bg-indigo-50 group-hover:bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-[18px]">mail</span>
                                    </span>
                                    info@indigostsolar.com
                                </a>
                            </li>
                            <li>
                                <Link to="/contact" className="flex items-center gap-3 py-1 text-gray-600 hover:text-primary text-sm transition-colors group">
                                    <span className="shrink-0 size-8 rounded-lg bg-indigo-50 group-hover:bg-primary/10 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined text-[18px]">send</span>
                                    </span>
                                    Send an Inquiry
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <nav aria-label="Areas we serve" className="border-t border-indigo-100 pt-6 pb-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Solar &amp; EV in</span>
                    {CITIES.map((c) => (
                        <Link key={c.slug} className="inline-block py-1.5 text-gray-600 hover:text-primary text-sm transition-colors" to={`/solar-company-${c.slug}`}>{c.name}</Link>
                    ))}
                </nav>
                <div className="border-t border-indigo-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">© {new Date().getFullYear()} INDIGOST Group Pakistan. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link className="py-1 text-gray-500 hover:text-primary text-sm" to="/privacy">Privacy Policy</Link>
                        <Link className="py-1 text-gray-500 hover:text-primary text-sm" to="/terms">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
