import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

const LINKS = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/products', 'Products'], ['/projects', 'Projects'], ['/media', 'Media'], ['/contact', 'Contact']];

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const close = () => setIsMenuOpen(false);

    useEffect(() => {
        if (!isMenuOpen) return undefined;
        const onKey = (e) => e.key === 'Escape' && close();
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [isMenuOpen]);

    const linkClasses = ({ isActive }) =>
        `border-b-2 py-2 text-sm font-medium transition-colors ${isActive ? 'border-secondary text-primary' : 'border-transparent text-gray-600 hover:text-primary'}`;

    return (
        <nav aria-label="Main" className="fixed left-0 top-0 z-50 w-full border-b border-line bg-white">
            <div className="wrap flex h-[72px] items-center justify-between gap-4 lg:h-20">
                <Link to="/" className="flex shrink-0 items-center" onClick={close}>
                    <img src="/images/logo-wordmark.webp" alt="INDIGOST home" width="394" height="48" fetchPriority="high" className="h-5 w-auto sm:h-6" />
                </Link>
                <div className="hidden items-center gap-7 lg:flex">
                    {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={linkClasses}>{label}</NavLink>)}
                </div>
                <Link to="/contact" className="btn btn-primary hidden !min-h-[44px] !py-2 lg:inline-flex">
                    Partner With Us
                    <span className="material-symbols-outlined" aria-hidden="true">handshake</span>
                </Link>
                <button
                    type="button"
                    className="flex size-11 items-center justify-center rounded-lg text-navy hover:bg-indigo-50 lg:hidden"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                >
                    <span className="material-symbols-outlined" aria-hidden="true">{isMenuOpen ? 'close' : 'menu'}</span>
                </button>
            </div>
            {isMenuOpen && (
                <div id="mobile-menu" className="absolute left-0 top-full h-[calc(100dvh-72px)] w-full overflow-y-auto bg-white px-5 py-4 lg:hidden">
                    <div className="flex flex-col">
                        {LINKS.map(([to, label]) => (
                            <NavLink key={to} to={to} end={to === '/'} onClick={close} className={({ isActive }) => `border-b border-line py-4 text-base font-medium ${isActive ? 'text-primary' : 'text-gray-700'}`}>{label}</NavLink>
                        ))}
                        <Link to="/contact" className="btn btn-primary mt-6" onClick={close}>
                            Partner With Us
                            <span className="material-symbols-outlined" aria-hidden="true">handshake</span>
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
