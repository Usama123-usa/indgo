import { SITE_URL, SITE_NAME, LEGAL_NAME, PHONE, EMAIL, SOCIALS, OFFICES, url } from './config.js';

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

export const AREA_SERVED = [
    'Lahore', 'Islamabad', 'Rawalpindi', 'Bahawalpur', 'Multan', 'Karachi', 'Swat',
].map((name) => ({ '@type': 'City', name }));

export const organizationSchema = () => ({
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ElectricalContractor'],
    '@id': ORG_ID,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    alternateName: ['INDIGOST', 'Indigost Engineering', 'Indigost Solar'],
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png`, width: 612, height: 204 },
    image: `${SITE_URL}/images/og-default.jpg`,
    description:
        'INDIGOST Group designs and builds industrial and commercial solar power plants, battery energy storage systems (BESS) and ultra-fast EV charging stations across Pakistan.',
    foundingDate: '2015',
    telephone: PHONE,
    email: EMAIL,
    priceRange: '$$',
    sameAs: SOCIALS,
    areaServed: [{ '@type': 'Country', name: 'Pakistan' }, ...AREA_SERVED],
    knowsAbout: [
        'Solar PV EPC', 'Industrial solar', 'Commercial solar', 'Battery energy storage systems (BESS)',
        'EV charging stations', 'DC fast charging', 'Smart microgrids',
    ],
    contactPoint: [{
        '@type': 'ContactPoint',
        telephone: PHONE,
        email: EMAIL,
        contactType: 'customer service',
        areaServed: 'PK',
        availableLanguage: ['English', 'Urdu'],
    }],
    location: OFFICES.map((o) => ({
        '@type': 'Place',
        name: o.name,
        address: {
            '@type': 'PostalAddress',
            streetAddress: o.street,
            addressLocality: o.city,
            addressRegion: o.region,
            addressCountry: 'PK',
        },
    })),
});

export const websiteSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en-PK',
    publisher: { '@id': ORG_ID },
});

export const breadcrumbSchema = (trail) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: url(item.path),
    })),
});

export const faqSchema = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
});

export const serviceSchema = ({ name, description, path, cityName }) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: url(path),
    serviceType: 'Solar PV, battery storage and EV charging EPC',
    provider: { '@id': ORG_ID },
    areaServed: cityName
        ? { '@type': 'City', name: cityName, containedInPlace: { '@type': 'Country', name: 'Pakistan' } }
        : { '@type': 'Country', name: 'Pakistan' },
});

export const BUILD_DATE = new Date().toISOString().slice(0, 10);

export const webPageSchema = ({ name, description, path }) => ({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: url(path),
    inLanguage: 'en-PK',
    dateModified: BUILD_DATE,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': ORG_ID },
});
