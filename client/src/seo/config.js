// Single source of truth for everything SEO / schema related.
export const SITE_URL = 'https://www.indigostsolar.com';
export const SITE_NAME = 'INDIGOST Group';
export const LEGAL_NAME = 'Indigost Engineering (Pvt) Ltd';
export const PHONE = '+92-300-9358751';
export const PHONE_DISPLAY = '+92 300 9358751';
export const EMAIL = 'info@indigostsolar.com';
export const DEFAULT_OG_IMAGE = '/images/og-default.jpg';

export const SOCIALS = [
    'https://www.instagram.com/indigostsolar/',
    'https://www.linkedin.com/company/indigostsolar',
    'https://www.facebook.com/indigostsolar/',
];

// Offices taken from the Contact page.
export const OFFICES = [
    {
        name: 'INDIGOST Islamabad Office',
        street: 'Office# 2, Building# 1, Street# 1, Ali-Market, F-11/1',
        city: 'Islamabad',
        region: 'Islamabad Capital Territory',
    },
    {
        name: 'INDIGOST Lahore Office',
        street: 'G-595 Central Park Housing Scheme, Ferozepur Road',
        city: 'Lahore',
        region: 'Punjab',
    },
    {
        name: 'INDIGOST Bahawalpur Office',
        street: 'Shop# 21, 22, Rohi Plaza, Airport Road',
        city: 'Bahawalpur',
        region: 'Punjab',
    },
];

export const url = (path = '/') => `${SITE_URL}${path === '/' ? '/' : path}`;
